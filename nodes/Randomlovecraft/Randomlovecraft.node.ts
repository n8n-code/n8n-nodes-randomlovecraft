import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { sentencesDescription } from './resources/sentences';
import { booksDescription } from './resources/books';

export class Randomlovecraft implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Randomlovecraft',
		name: 'N8nDevRandomlovecraft',
		icon: { light: 'file:./randomlovecraft.svg', dark: 'file:./randomlovecraft.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Random sentences from the complete works of H.P. Lovecraft. CORS-enabled',
		defaults: { name: 'Randomlovecraft' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevRandomlovecraftApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Sentences",
					"value": "Sentences",
					"description": ""
				},
				{
					"name": "Books",
					"value": "Books",
					"description": ""
				}
			],
			"default": ""
		},
		...sentencesDescription,
		...booksDescription
		],
	};
}
