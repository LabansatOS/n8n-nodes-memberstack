import type { INodeProperties } from 'n8n-workflow';
import { deletedPostReceive, memberIdField } from '../../shared/descriptions';

const showOnlyForMemberDelete = {
	resource: ['member'],
	operation: ['delete'],
};

export const memberDeleteDescription: INodeProperties[] = [
	{
		...memberIdField,
		displayOptions: {
			show: showOnlyForMemberDelete,
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: {
			show: showOnlyForMemberDelete,
		},
		options: [
			{
				displayName: 'Cancel Stripe Subscriptions',
				name: 'cancelStripeSubscriptions',
				type: 'boolean',
				default: false,
				description: 'Whether to cancel associated Stripe subscriptions',
				routing: {
					send: {
						type: 'body',
						property: 'cancelStripeSubscriptions',
					},
				},
			},
			{
				displayName: 'Delete Stripe Customer',
				name: 'deleteStripeCustomer',
				type: 'boolean',
				default: false,
				description: 'Whether to delete the associated Stripe customer',
				routing: {
					send: {
						type: 'body',
						property: 'deleteStripeCustomer',
					},
				},
			},
		],
	},
];

export const memberDeleteRouting = {
	request: {
		method: 'DELETE' as const,
		url: '=/members/{{ $parameter.memberId }}',
	},
	output: {
		postReceive: [deletedPostReceive],
	},
};
