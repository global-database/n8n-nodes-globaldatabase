import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class GlobalDatabaseApi implements ICredentialType {
	name = 'globalDatabaseApi';

	displayName = 'Global Database API';

	icon: Icon = { light: 'file:../nodes/icons/globaldatabase.png', dark: 'file:../nodes/icons/globaldatabase.png' };

	documentationUrl = 'https://github.com/global-database/n8n-nodes-globaldatabase';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description: 'Find your API key in the Global Database account portal.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Token {{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.globaldatabase.com',
			url: '/v2/me',
			method: 'GET',
		},
	};
}
