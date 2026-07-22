import type {
	DeclarativeRestApiSettings,
	IDataObject,
	IExecutePaginationFunctions,
	INodeExecutionData,
} from 'n8n-workflow';
import { simplifyMember } from './descriptions';

type MembersListResponse = {
	data?: IDataObject[] | null;
	hasNextPage?: boolean;
	endCursor?: number | string | null;
};

/**
 * Cursor pagination for GET /members when Return All is enabled.
 * Updates qs.after in place so limit/order/includeJSON survive across pages
 * (n8n generic pagination shallow-replaces options.qs).
 *
 * Applies data unwrap + simplify here because function paginators bypass
 * operation-level postReceive on the aggregated result.
 */
export async function memberCursorPagination(
	this: IExecutePaginationFunctions,
	requestOptions: DeclarativeRestApiSettings.ResultOptions,
): Promise<INodeExecutionData[]> {
	const qs = { ...((requestOptions.options.qs as IDataObject) ?? {}) };
	qs.limit = 100;

	const simplify = this.getNodeParameter('simplify', true) as boolean;
	const aggregated: INodeExecutionData[] = [];
	let hasNextPage = false;
	let after: unknown = qs.after;

	do {
		if (after != null && after !== '') {
			qs.after = after as string | number;
		} else {
			delete qs.after;
		}

		const response = (await this.helpers.httpRequestWithAuthentication.call(this, 'memberstackApi', {
			method: 'GET',
			baseURL: 'https://admin.memberstack.com',
			url: '/members',
			qs,
			json: true,
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		})) as MembersListResponse;

		const members = Array.isArray(response.data) ? response.data : [];

		for (const member of members) {
			if (member === null || member === undefined) {
				aggregated.push({ json: null as unknown as IDataObject });
				continue;
			}

			aggregated.push({
				json: simplify ? simplifyMember(member) : member,
			});
		}

		hasNextPage = Boolean(response.hasNextPage);
		after = response.endCursor;
	} while (hasNextPage);

	return aggregated;
}
