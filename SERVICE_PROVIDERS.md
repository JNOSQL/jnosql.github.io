# Eclipse JNoSQL Service Provider Listing Policy

> **Status: proposed.** This policy is a project-specific proposal for the Eclipse JNoSQL website. It has not yet been reviewed or approved by the project maintainers, and it is **not** a requirement imposed by the Eclipse Foundation. See [Open decisions for maintainers](#open-decisions-for-maintainers).

This document is the single authoritative source for the listing criteria. The summary on the [Support & Services](https://jnosql.github.io/docs/support.html) page only links to it and must be kept consistent with it.

The Eclipse Foundation Management Organization (EMO) has confirmed that project content may list independent entities providing relevant professional support and services. See the [Eclipse Foundation Project Handbook](https://www.eclipse.org/projects/handbook/#resources-vendor-specific) for the Foundation's guidance on vendor-specific resources and [vendor neutrality](https://www.eclipse.org/projects/handbook/#starting-vendor-neutrality). The EMO also advises against professional contact forms on project websites because of vendor-neutrality, privacy and GDPR concerns.

## Purpose

The Eclipse JNoSQL website may list independent professionals and organizations offering relevant services to users of Eclipse JNoSQL and its ecosystem.

The directory exists to help users discover independent expertise. It is not a commercial support programme operated by the Eclipse JNoSQL project or the Eclipse Foundation.

## Eligibility

The following objective criteria are proposed for every listing:

1. An individual provider is an active Eclipse JNoSQL committer, or an organization has an active Eclipse JNoSQL committer associated with it.
2. The provider offers professional services relevant to Eclipse JNoSQL or its persistence ecosystem.
3. The provider supplies a name, a concise factual description and at least one public professional contact destination.
4. The provider clearly distinguishes its commercial activities from the open-source project.
5. The provider agrees to the same presentation and listing requirements applied to all providers.
6. The provider keeps its published information accurate and current.

The active-committer criterion is a proposed project-specific eligibility rule inspired by an example given by the EMO. It is not an Eclipse Foundation-wide mandatory rule.

### Verifying committer status and association

- **Individuals:** the applicant is listed as a committer on the [Eclipse JNoSQL project page](https://projects.eclipse.org/projects/ee4j.jnosql), which is maintained through the Eclipse Foundation committer processes.
- **Organizations:** the applicant names the Eclipse JNoSQL committer associated with it, and a reviewer confirms that the person is a committer using the same project page. The association is stated by the applicant and reviewed by the project; the project does not require contracts or other private documents.
- **Active participation:** the project has not established a formal definition of "active". This policy does not invent a contribution threshold, a minimum number of commits or a commercial certification. Until the maintainers adopt a definition, reviewers apply the project's existing committer governance, and the question is flagged below for maintainer approval.

## Listing information

A provider may supply:

- Name.
- Individual or organization classification.
- Concise service description.
- Relevant service categories.
- Public professional website.
- Public professional contact email.
- Optional professional title.
- Optional factual credentials.
- Optional authorized photograph or organization logo.

At least one professional contact destination (website or public professional email) is required. A personal email address and a photograph are not required, and no unnecessary personal information is requested. A listing without an authorized image uses a neutral icon.

Listings are stored as metadata in [`_data/service_providers.yml`](_data/service_providers.yml) and rendered by one shared template.

## Equal treatment and ordering

All eligible providers receive the same:

- Listing format.
- Visual prominence.
- Available metadata fields.
- Contact-link options.
- Eligibility assessment.
- Review process.

Providers are listed alphabetically by name.

The directory does not include:

- Sponsored listings.
- Paid priority placement.
- Recommended provider badges.
- Preferred provider labels.
- Commercial rankings.
- Exclusive provider arrangements.

Project leadership status does not grant preferential treatment.

## Requesting a listing

Providers request inclusion through the [project website repository](https://github.com/JNOSQL/jnosql.github.io).

1. Review the eligibility criteria in this document.
2. Prepare the required public listing information.
3. Open an issue or submit a pull request following the established project contribution workflow.
4. The request is reviewed according to the same criteria applied to other providers.
5. The listing is published only after the appropriate project review.

Submit public information only. Do not disclose private contact details, identity documents, customer information or commercial contracts in public GitHub issues or pull requests.

## Review and conflicts of interest

Listing decisions are transparent and based on the criteria published here.

A provider who is also a project maintainer must not be the sole reviewer or approver of their own listing. Where a conflict of interest exists, another appropriate project committer or maintainer reviews the request. The same procedure applies to the initial provider listing.

Eclipse Foundation staff have not individually approved any listed provider, and no listing should be read as implying that.

## Updates and removal

Providers are responsible for keeping their information accurate. A provider may request an update or removal through the project repository.

A listing may be reviewed when:

- Eligibility changes.
- Published information becomes inaccurate.
- Contact destinations stop working.
- The provider no longer offers relevant services.
- The listing no longer satisfies the published criteria.

Reviews follow the same transparent project procedures as listing requests. This policy sets no fixed review schedule or other removal rules unless the project explicitly adopts them.

## Independence and disclaimer

Professional services are offered independently by the listed providers. The Eclipse JNoSQL project and the Eclipse Foundation do not operate, endorse or guarantee these services.

Users are responsible for evaluating providers and arranging professional services directly with them. Commercial terms, pricing, availability, service commitments and contractual obligations are matters between the provider and its customers.

A directory listing does not constitute a certification, endorsement or guarantee of service quality.

## Privacy

The project website does not collect professional service inquiries through contact forms. Professional contact information is limited to public information supplied for the purpose of the directory.

Users contact providers directly through their independent professional websites or published contact email addresses. Provider-specific privacy obligations remain with the independent provider, according to the applicable circumstances.

## Open decisions for maintainers

This policy and the initial listing (Otavio Santana) require independent review by the project maintainers before publication. Implementation of the directory is not governance approval. The maintainers should decide:

1. Whether to adopt the proposed active-committer criterion.
2. How "active" participation is defined, if at all.
3. Who reviews the initial listing, given that its provider is a project maintainer.
4. Whether the credentials shown for the initial listing are accurate.
