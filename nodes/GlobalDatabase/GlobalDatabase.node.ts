import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

const showOnlyForFindByWebsite = { operation: ['findCompanyByWebsite'] };
const showOnlyForFindCompany = { operation: ['findCompany'] };
const showOnlyForFinancials = { operation: ['companyFinancials'] };
const showOnlyForKyb = { operation: ['kybSearch'] };

export class GlobalDatabase implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Global Database',
		name: 'globalDatabase',
		icon: { light: 'file:../icons/globaldatabase.png', dark: 'file:../icons/globaldatabase.png' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description:
			'Company profiles, financials, ownership, and KYB/compliance lookups from official government registries',
		defaults: {
			name: 'Global Database',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'globalDatabaseApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.globaldatabase.com',
			headers: {
				Accept: 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Find Company by Website',
						value: 'findCompanyByWebsite',
						action: 'Find company by website',
						description: 'Look up a company by website or domain',
						routing: {
							request: {
								method: 'POST',
								url: '/v2/enrichment/url',
								body: { include_provenance: true },
							},
						},
					},
					{
						name: 'Find Company (By Name or Identifier)',
						value: 'findCompany',
						action: 'Find company by name or identifier',
						description:
							'Resolve a company from any combination of name, registration number, VAT number, ticker, website, email, or LinkedIn',
						routing: {
							request: {
								method: 'POST',
								url: '/v2/autocomplete',
								body: { include_provenance: true },
							},
						},
					},
					{
						name: 'Get Company Financials',
						value: 'companyFinancials',
						action: 'Get company financials',
						description: 'Filed financial statements for a company, by year or full history',
						routing: {
							request: {
								method: 'GET',
								url: '=/v2/financial/{{$parameter.companyId}}',
							},
						},
					},
					{
						name: 'KYB / Registry Search',
						value: 'kybSearch',
						action: 'Search official registries',
						description:
							'Search official government registries for a company, for KYB and compliance checks',
						routing: {
							request: {
								method: 'POST',
								url: '/v2/kyb/search',
							},
						},
					},
				],
				default: 'findCompanyByWebsite',
			},

			// --- Find Company by Website ---
			{
				displayName: 'Website',
				name: 'website',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'tesco.com',
				description: 'Website or domain, e.g. tesco.com (the scheme is optional)',
				displayOptions: { show: showOnlyForFindByWebsite },
				routing: { send: { type: 'body', property: 'url' } },
			},

			// --- Find Company (by name or identifier) ---
			{
				displayName: 'Identifiers',
				name: 'identifiers',
				type: 'collection',
				placeholder: 'Add Identifier',
				default: {},
				description: 'Add at least one. More identifiers give a more precise match.',
				displayOptions: { show: showOnlyForFindCompany },
				options: [
					{
						displayName: 'Company Name',
						name: 'name',
						type: 'string',
						default: '',
						routing: {
							send: { type: 'body', property: 'name', value: '={{$value || undefined}}' },
						},
					},
					{
						displayName: 'Country Code',
						name: 'countryCode',
						type: 'string',
						default: '',
						description: 'ISO 3166-1 alpha-2, e.g. GB',
						routing: {
							send: { type: 'body', property: 'country_code', value: '={{$value || undefined}}' },
						},
					},
					{
						displayName: 'Email',
						name: 'email',
						type: 'string',
						default: '',
						placeholder: 'name@email.com',
						routing: {
							send: { type: 'body', property: 'email', value: '={{$value || undefined}}' },
						},
					},
					{
						displayName: 'LinkedIn URL',
						name: 'linkedin',
						type: 'string',
						default: '',
						routing: {
							send: { type: 'body', property: 'linkedin', value: '={{$value || undefined}}' },
						},
					},
					{
						displayName: 'Registration Number',
						name: 'registrationNumber',
						type: 'string',
						default: '',
						routing: {
							send: { type: 'body', property: 'registration_number', value: '={{$value || undefined}}' },
						},
					},
					{
						displayName: 'Stock Ticker',
						name: 'ticker',
						type: 'string',
						default: '',
						routing: {
							send: { type: 'body', property: 'ticker', value: '={{$value || undefined}}' },
						},
					},
					{
						displayName: 'VAT Number',
						name: 'vatNumber',
						type: 'string',
						default: '',
						routing: {
							send: { type: 'body', property: 'vat_number', value: '={{$value || undefined}}' },
						},
					},
					{
						displayName: 'Website',
						name: 'website',
						type: 'string',
						default: '',
						routing: {
							send: { type: 'body', property: 'website', value: '={{$value || undefined}}' },
						},
					},
				],
			},

			// --- Get Company Financials ---
			{
				displayName: 'Company ID',
				name: 'companyId',
				type: 'string',
				default: '',
				required: true,
				description: 'From "Find Company by Website" or "Find Company (By Name or Identifier)"',
				displayOptions: { show: showOnlyForFinancials },
			},
			{
				displayName: 'Options',
				name: 'options',
				type: 'collection',
				placeholder: 'Add Option',
				default: {},
				displayOptions: { show: showOnlyForFinancials },
				options: [
					{
						displayName: 'Year',
						name: 'year',
						type: 'number',
						default: 2025,
						description: 'Financial year to return. Leave unset for every year on file.',
						routing: {
							send: { type: 'query', property: 'year', value: '={{$value || undefined}}' },
						},
					},
				],
			},

			// --- KYB / Registry Search ---
			{
				displayName: 'Jurisdiction',
				name: 'location',
				type: 'string',
				default: '',
				required: true,
				description: 'The country/registry to search, e.g. GB',
				displayOptions: { show: showOnlyForKyb },
				routing: { send: { type: 'body', property: 'location' } },
			},
			{
				displayName: 'Additional Fields',
				name: 'additionalFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				description: 'Add at least one identifier to search for',
				displayOptions: { show: showOnlyForKyb },
				options: [
					{
						displayName: 'Company Name',
						name: 'name',
						type: 'string',
						default: '',
						routing: {
							send: { type: 'body', property: 'name', value: '={{$value || undefined}}' },
						},
					},
					{
						displayName: 'Registration Number',
						name: 'registrationNumber',
						type: 'string',
						default: '',
						routing: {
							send: { type: 'body', property: 'registration_number', value: '={{$value || undefined}}' },
						},
					},
					{
						displayName: 'Stock Ticker',
						name: 'ticker',
						type: 'string',
						default: '',
						routing: {
							send: { type: 'body', property: 'ticker', value: '={{$value || undefined}}' },
						},
					},
					{
						displayName: 'VAT Number',
						name: 'vatNumber',
						type: 'string',
						default: '',
						routing: {
							send: { type: 'body', property: 'vat_number', value: '={{$value || undefined}}' },
						},
					},
				],
			},
		],
	};
}
