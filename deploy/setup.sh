#!/usr/bin/env bash
set -euo pipefail
if ! command -v aws >/dev/null 2>&1; then
  echo "AWS CLI not found. Open AWS CloudShell in the account that owns joshduck.com:" >&2
  echo "https://ap-southeast-2.console.aws.amazon.com/cloudshell/home?region=ap-southeast-2" >&2
  echo "Clone the repository there and run bash deploy/setup.sh from its root." >&2
  exit 127
fi

cd "$(dirname "$0")"
export AWS_DEFAULT_REGION=ap-southeast-2 AWS_REGION=ap-southeast-2 AWS_PAGER=""
stack=joshduck-website-publisher
account=$(aws sts get-caller-identity --query Account --output text)
region=$(aws s3api get-bucket-location --bucket joshduck.com --expected-bucket-owner "$account" --query LocationConstraint --output text)
if [[ "$region" != "$AWS_REGION" ]]; then
  echo "Unexpected bucket region: $region. Verify the site origin before proceeding." >&2
  exit 1
fi

provider="arn:aws:iam::$account:oidc-provider/token.actions.githubusercontent.com"
providers=$(aws iam list-open-id-connect-providers --query 'OpenIDConnectProviderList[].Arn' --output text)
create=yes
if grep -Fqw "$provider" <<< "$providers"; then
  audience=$(aws iam get-open-id-connect-provider --open-id-connect-provider-arn "$provider" --query "contains(ClientIDList, 'sts.amazonaws.com')" --output text)
  if [[ "$audience" != True ]]; then
    echo "Existing GitHub provider needs the sts.amazonaws.com audience." >&2
    exit 1
  fi
  create=no
  # Preserve ownership when rerunning a stack that created its own provider.
  stacks=$(aws cloudformation list-stacks --query "StackSummaries[?StackName=='$stack' && StackStatus!='DELETE_COMPLETE'].StackName" --output text)
  if [[ "$stacks" == "$stack" ]]; then
    create=$(aws cloudformation describe-stacks --stack-name "$stack" --query "Stacks[0].Parameters[?ParameterKey=='CreateProvider'].ParameterValue | [0]" --output text)
  fi
fi

aws cloudformation deploy --stack-name "$stack" --template-file github-role.yml \
  --capabilities CAPABILITY_IAM --parameter-overrides CreateProvider="$create" --no-fail-on-empty-changeset
echo "Set the GitHub Actions repository variable AWS_DEPLOY_ROLE_ARN to:"
aws cloudformation describe-stacks --stack-name "$stack" --query 'Stacks[0].Outputs[0].OutputValue' --output text
