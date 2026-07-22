import type {
	IDataObject,
	IExecuteSingleFunctions,
	IHttpRequestOptions,
	INodeExecutionData,
	INodeProperties,
	IN8nHttpFullResponse,
	PostReceiveAction,
	PreSendAction,
} from 'n8n-workflow';

export const memberIdOrEmailField: INodeProperties = {
	displayName: 'Member ID or Email',
	name: 'memberId',
	type: 'string',
	required: true,
	default: '',
	placeholder: 'e.g. mem_abc123',
	hint: 'Accepts a member ID (mem_…) or email address',
	description: 'The member ID or email address',
};

export const memberIdField: INodeProperties = {
	displayName: 'Member ID',
	name: 'memberId',
	type: 'string',
	required: true,
	default: '',
	placeholder: 'e.g. mem_abc123',
	description: 'The member ID (starts with mem_)',
};

export const planIdField: INodeProperties = {
	displayName: 'Plan ID',
	name: 'planId',
	type: 'string',
	required: true,
	default: '',
	placeholder: 'e.g. pln_abc123',
	description: 'The free plan ID (starts with pln_)',
	routing: {
		send: {
			type: 'body',
			property: 'planId',
		},
	},
};

export const freePlanNotice: INodeProperties = {
	displayName:
		'Only free plans (IDs starting with pln_) can be added or removed via the Admin API. Paid plans require Stripe checkout.',
	name: 'freePlanNotice',
	type: 'notice',
	default: '',
};

export const getMissingMemberNotice: INodeProperties = {
	displayName:
		'If no member matches the ID or email, Memberstack returns 200 with data set to null (not a 404).',
	name: 'getMissingMemberNotice',
	type: 'notice',
	default: '',
};

/** Extract the API `data` property as the item root */
export const rootDataPostReceive: PostReceiveAction = {
	type: 'rootProperty',
	properties: {
		property: 'data',
	},
};

/** Confirm delete success per n8n UX guidelines */
export const deletedPostReceive: PostReceiveAction = {
	type: 'set',
	properties: {
		value: '={{ { "deleted": true } }}',
	},
};

/** Confirm empty-body success (add/remove plan) */
export const successPostReceive: PostReceiveAction = {
	type: 'set',
	properties: {
		value: '={{ { "success": true } }}',
	},
};

export function simplifyMember(member: IDataObject): IDataObject {
	const simplified: IDataObject = {
		id: member.id,
		auth: member.auth,
		verified: member.verified,
		createdAt: member.createdAt,
		lastLogin: member.lastLogin,
		customFields: member.customFields,
		planConnections: member.planConnections,
		permissions: member.permissions,
		loginRedirect: member.loginRedirect,
	};

	// Preserve opt-in payload fields when the API returned them
	if (member.teams !== undefined) {
		simplified.teams = member.teams;
	}
	if (member.json !== undefined) {
		simplified.json = member.json;
	}

	return simplified;
}

/**
 * Function postReceive (Okta-style). Maps each item; preserves null for missing members;
 * keeps teams/json when present.
 */
export async function simplifyMemberPostReceive(
	this: IExecuteSingleFunctions,
	items: INodeExecutionData[],
	response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
	void response;
	const simplify = this.getNodeParameter('simplify', true) as boolean;
	if (!simplify) {
		return items;
	}

	return items.map((item) => {
		const member = item.json;

		if (member === null || member === undefined) {
			return { json: null as unknown as IDataObject, pairedItem: item.pairedItem };
		}

		if (typeof member !== 'object' || Array.isArray(member)) {
			return item;
		}

		return {
			json: simplifyMember(member as IDataObject),
			pairedItem: item.pairedItem,
		};
	});
}

/** Omit blank password so passwordless creates do not send password: "" */
export const omitEmptyPasswordPreSend: PreSendAction = async function omitEmptyPasswordPreSend(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
	const body = requestOptions.body;

	if (body && typeof body === 'object' && !Array.isArray(body)) {
		const password = (body as IDataObject).password;
		if (password === '' || password === null || password === undefined) {
			delete (body as IDataObject).password;
		}
	}

	return requestOptions;
};

export const simplifyField: INodeProperties = {
	displayName: 'Simplify',
	name: 'simplify',
	type: 'boolean',
	default: true,
	description: 'Whether to return a simplified version of the response instead of the raw data',
};
