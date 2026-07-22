import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class MemberstackApi implements ICredentialType {
	name = 'memberstackApi';

	displayName = 'Memberstack API';

	icon: Icon = { light: 'file:../icons/memberstack.svg', dark: 'file:../icons/memberstack.dark.svg' };

	documentationUrl = 'https://developers.memberstack.com/admin-rest-api/quick-start';

	properties: INodeProperties[] = [
		{
			displayName: 'Secret Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Secret key from the Memberstack dashboard (Dev Tools → Keys & IDs). Use sk_sb_… for test mode or sk_… for live.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-API-KEY': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://admin.memberstack.com',
			url: '/members',
			method: 'GET',
		},
	};
}
