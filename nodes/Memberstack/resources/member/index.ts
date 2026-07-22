import type { INodeProperties } from 'n8n-workflow';
import { memberAddPlanDescription, memberAddPlanRouting } from './addPlan';
import { memberCreateDescription, memberCreateRouting } from './create';
import { memberDeleteDescription, memberDeleteRouting } from './deleteMember';
import { memberGetDescription, memberGetRouting } from './get';
import { memberGetAllDescription, memberGetAllRouting } from './getAll';
import { memberRemovePlanDescription, memberRemovePlanRouting } from './removePlan';
import { memberUpdateDescription, memberUpdateRouting } from './update';

const showOnlyForMember = {
	resource: ['member'],
};

export const memberOperations: INodeProperties = {
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: showOnlyForMember,
	},
	options: [
		{
			name: 'Add Plan',
			value: 'addPlan',
			action: 'Add plan to member',
			description: 'Add a free plan to an existing member',
			routing: memberAddPlanRouting,
		},
		{
			name: 'Create',
			value: 'create',
			action: 'Create member',
			description: 'Create a new member',
			routing: memberCreateRouting,
		},
		{
			name: 'Delete',
			value: 'delete',
			action: 'Delete member',
			description: 'Permanently delete a member',
			routing: memberDeleteRouting,
		},
		{
			name: 'Get',
			value: 'get',
			action: 'Get member',
			description: 'Retrieve a member by ID or email',
			routing: memberGetRouting,
		},
		{
			name: 'Get Many',
			value: 'getAll',
			action: 'Get many members',
			description: 'Retrieve a list of members',
			routing: memberGetAllRouting,
		},
		{
			name: 'Remove Plan',
			value: 'removePlan',
			action: 'Remove plan from member',
			description: 'Remove a free plan from an existing member',
			routing: memberRemovePlanRouting,
		},
		{
			name: 'Update',
			value: 'update',
			action: 'Update member',
			description: 'Update an existing member',
			routing: memberUpdateRouting,
		},
	],
	default: 'getAll',
};

export const memberFields: INodeProperties[] = [
	...memberAddPlanDescription,
	...memberCreateDescription,
	...memberDeleteDescription,
	...memberGetDescription,
	...memberGetAllDescription,
	...memberRemovePlanDescription,
	...memberUpdateDescription,
];

export const memberDescription: INodeProperties[] = [memberOperations, ...memberFields];
