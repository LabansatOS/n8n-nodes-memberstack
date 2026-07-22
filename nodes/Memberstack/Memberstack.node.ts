import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { memberDescription } from './resources/member';

export class Memberstack implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Memberstack',
		name: 'memberstack',
		icon: { light: 'file:memberstack.svg', dark: 'file:memberstack.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with the Memberstack Admin REST API',
		defaults: {
			name: 'Memberstack',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'memberstackApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://admin.memberstack.com',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Member',
						value: 'member',
					},
				],
				default: 'member',
			},
			...memberDescription,
		],
	};
}
