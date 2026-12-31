# joshduck-com

Josh Duck’s personal site, built with React and Vite.

Use Node.js 24 and npm. Run `npm ci` to install the locked dependencies,
then `npm start` for local development.

- `npm test` runs the route and content tests.
- `npm run build` builds and prerenders the static site into `build/`.
- `npx vite preview` serves the production build locally.

Project and résumé entries live in `src/data/`. The blog archive is kept
outside the published site.

## Publish to S3

The Website workflow tests and builds pushes to master. Publishing is skipped
until the repository variable `AWS_DEPLOY_ROLE_ARN` is set.

1. Confirm the domain still uses the existing `joshduck.com` bucket in
   `ap-southeast-2`. From the repository root in AWS CloudShell in the bucket
   owner's account, review `deploy/github-role.yml` and run `bash deploy/setup.sh`.
   This creates the CloudFormation stack `joshduck-website-publisher`. It reuses
   an existing GitHub OIDC provider or creates one if needed. The role trusts
   only this repository's master branch and grants upload access without deletes.
2. Add the output ARN as an [Actions repository variable](https://github.com/joshduck/joshduck-com/settings/variables/actions)
   named `AWS_DEPLOY_ROLE_ARN`. No AWS access keys are needed.
3. Run [Website](https://github.com/joshduck/joshduck-com/actions/workflows/site.yml)
   manually on master for the first upload. Check the publish job and verify
   the public projects page. Subsequent pushes by joshduck publish automatically. Only the owner can
   trigger or rerun publishing from master.

The workflow preserves existing bucket policies, DNS and CDN settings. It does
not remove previously uploaded objects, including old blog files.
