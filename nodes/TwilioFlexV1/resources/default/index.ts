import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "List Channel",
					"value": "List Channel",
					"action": "List Channel",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Channels"
						}
					}
				},
				{
					"name": "Create Channel",
					"value": "Create Channel",
					"action": "Create Channel",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Channels"
						}
					}
				},
				{
					"name": "Delete Channel",
					"value": "Delete Channel",
					"action": "Delete Channel",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Channels/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Channel",
					"value": "Fetch Channel",
					"action": "Fetch Channel",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Channels/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Configuration",
					"value": "Fetch Configuration",
					"action": "Fetch Configuration",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Configuration"
						}
					}
				},
				{
					"name": "List Flex Flow",
					"value": "List Flex Flow",
					"action": "List Flex Flow",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/FlexFlows"
						}
					}
				},
				{
					"name": "Create Flex Flow",
					"value": "Create Flex Flow",
					"action": "Create Flex Flow",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/FlexFlows"
						}
					}
				},
				{
					"name": "Delete Flex Flow",
					"value": "Delete Flex Flow",
					"action": "Delete Flex Flow",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/FlexFlows/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Flex Flow",
					"value": "Fetch Flex Flow",
					"action": "Fetch Flex Flow",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/FlexFlows/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Flex Flow",
					"value": "Update Flex Flow",
					"action": "Update Flex Flow",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/FlexFlows/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Insights Conversations",
					"value": "List Insights Conversations",
					"action": "List Insights Conversations",
					"description": "To get conversation with segment id",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Insights/Conversations"
						}
					}
				},
				{
					"name": "List Insights Assessments",
					"value": "List Insights Assessments",
					"action": "List Insights Assessments",
					"description": "Get assessments done for a conversation by logged in user",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Insights/QM/Assessments"
						}
					}
				},
				{
					"name": "Create Insights Assessments",
					"value": "Create Insights Assessments",
					"action": "Create Insights Assessments",
					"description": "Add assessments against conversation to dynamo db. Used in assessments screen by user. Users can select the questionnaire and pick up answers for each and every question.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Insights/QM/Assessments"
						}
					}
				},
				{
					"name": "List Insights Assessments Comment",
					"value": "List Insights Assessments Comment",
					"action": "List Insights Assessments Comment",
					"description": "To create a comment assessment for a conversation",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Insights/QM/Assessments/Comments"
						}
					}
				},
				{
					"name": "Create Insights Assessments Comment",
					"value": "Create Insights Assessments Comment",
					"action": "Create Insights Assessments Comment",
					"description": "To create a comment assessment for a conversation",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Insights/QM/Assessments/Comments"
						}
					}
				},
				{
					"name": "Update Insights Assessments",
					"value": "Update Insights Assessments",
					"action": "Update Insights Assessments",
					"description": "Update a specific Assessment assessed earlier",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Insights/QM/Assessments/{{$parameter[\"AssessmentId\"]}}"
						}
					}
				},
				{
					"name": "List Insights Questionnaires Category",
					"value": "List Insights Questionnaires Category",
					"action": "List Insights Questionnaires Category",
					"description": "To get all the categories",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Insights/QM/Categories"
						}
					}
				},
				{
					"name": "Create Insights Questionnaires Category",
					"value": "Create Insights Questionnaires Category",
					"action": "Create Insights Questionnaires Category",
					"description": "To create a category for Questions",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Insights/QM/Categories"
						}
					}
				},
				{
					"name": "Delete Insights Questionnaires Category",
					"value": "Delete Insights Questionnaires Category",
					"action": "Delete Insights Questionnaires Category",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Insights/QM/Categories/{{$parameter[\"CategoryId\"]}}"
						}
					}
				},
				{
					"name": "Update Insights Questionnaires Category",
					"value": "Update Insights Questionnaires Category",
					"action": "Update Insights Questionnaires Category",
					"description": "To update the category for Questions",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Insights/QM/Categories/{{$parameter[\"CategoryId\"]}}"
						}
					}
				},
				{
					"name": "List Insights Questionnaires",
					"value": "List Insights Questionnaires",
					"action": "List Insights Questionnaires",
					"description": "To get all questionnaires with questions",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Insights/QM/Questionnaires"
						}
					}
				},
				{
					"name": "Create Insights Questionnaires",
					"value": "Create Insights Questionnaires",
					"action": "Create Insights Questionnaires",
					"description": "To create a Questionnaire",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Insights/QM/Questionnaires"
						}
					}
				},
				{
					"name": "Delete Insights Questionnaires",
					"value": "Delete Insights Questionnaires",
					"action": "Delete Insights Questionnaires",
					"description": "To delete the questionnaire",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Insights/QM/Questionnaires/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Fetch Insights Questionnaires",
					"value": "Fetch Insights Questionnaires",
					"action": "Fetch Insights Questionnaires",
					"description": "To get the Questionnaire Detail",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Insights/QM/Questionnaires/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Update Insights Questionnaires",
					"value": "Update Insights Questionnaires",
					"action": "Update Insights Questionnaires",
					"description": "To update the questionnaire",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Insights/QM/Questionnaires/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "List Insights Questionnaires Question",
					"value": "List Insights Questionnaires Question",
					"action": "List Insights Questionnaires Question",
					"description": "To get all the question for the given categories",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Insights/QM/Questions"
						}
					}
				},
				{
					"name": "Create Insights Questionnaires Question",
					"value": "Create Insights Questionnaires Question",
					"action": "Create Insights Questionnaires Question",
					"description": "To create a question for a Category",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Insights/QM/Questions"
						}
					}
				},
				{
					"name": "Delete Insights Questionnaires Question",
					"value": "Delete Insights Questionnaires Question",
					"action": "Delete Insights Questionnaires Question",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Insights/QM/Questions/{{$parameter[\"QuestionId\"]}}"
						}
					}
				},
				{
					"name": "Update Insights Questionnaires Question",
					"value": "Update Insights Questionnaires Question",
					"action": "Update Insights Questionnaires Question",
					"description": "To update the question",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Insights/QM/Questions/{{$parameter[\"QuestionId\"]}}"
						}
					}
				},
				{
					"name": "Fetch Insights Settings Answersets",
					"value": "Fetch Insights Settings Answersets",
					"action": "Fetch Insights Settings Answersets",
					"description": "To get the Answer Set Settings for an Account",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Insights/QM/Settings/AnswerSets"
						}
					}
				},
				{
					"name": "Fetch Insights Settings Comment",
					"value": "Fetch Insights Settings Comment",
					"action": "Fetch Insights Settings Comment",
					"description": "To get the Comment Settings for an Account",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Insights/QM/Settings/CommentTags"
						}
					}
				},
				{
					"name": "List Insights Segments",
					"value": "List Insights Segments",
					"action": "List Insights Segments",
					"description": "To get segments for given reservation Ids",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Insights/Segments"
						}
					}
				},
				{
					"name": "Fetch Insights Segments",
					"value": "Fetch Insights Segments",
					"action": "Fetch Insights Segments",
					"description": "To get the Segments of an Account",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Insights/Segments/{{$parameter[\"SegmentId\"]}}"
						}
					}
				},
				{
					"name": "Create Insights Session",
					"value": "Create Insights Session",
					"action": "Create Insights Session",
					"description": "To obtain session details for fetching reports and dashboards",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Insights/Session"
						}
					}
				},
				{
					"name": "Fetch Insights User Roles",
					"value": "Fetch Insights User Roles",
					"action": "Fetch Insights User Roles",
					"description": "This is used by Flex UI and Quality Management to fetch the Flex Insights roles for the user",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Insights/UserRoles"
						}
					}
				},
				{
					"name": "Create Interaction",
					"value": "Create Interaction",
					"action": "Create Interaction",
					"description": "Create a new Interaction.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Interactions"
						}
					}
				},
				{
					"name": "List Interaction Channel",
					"value": "List Interaction Channel",
					"action": "List Interaction Channel",
					"description": "List all Channels for an Interaction.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Interactions/{{$parameter[\"InteractionSid\"]}}/Channels"
						}
					}
				},
				{
					"name": "List Interaction Channel Invite",
					"value": "List Interaction Channel Invite",
					"action": "List Interaction Channel Invite",
					"description": "List all Invites for a Channel.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Interactions/{{$parameter[\"InteractionSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Invites"
						}
					}
				},
				{
					"name": "Create Interaction Channel Invite",
					"value": "Create Interaction Channel Invite",
					"action": "Create Interaction Channel Invite",
					"description": "Invite an Agent or a TaskQueue to a Channel.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Interactions/{{$parameter[\"InteractionSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Invites"
						}
					}
				},
				{
					"name": "List Interaction Channel Participant",
					"value": "List Interaction Channel Participant",
					"action": "List Interaction Channel Participant",
					"description": "List all Participants for a Channel.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Interactions/{{$parameter[\"InteractionSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Participants"
						}
					}
				},
				{
					"name": "Create Interaction Channel Participant",
					"value": "Create Interaction Channel Participant",
					"action": "Create Interaction Channel Participant",
					"description": "Add a Participant to a Channel.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Interactions/{{$parameter[\"InteractionSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Participants"
						}
					}
				},
				{
					"name": "Update Interaction Channel Participant",
					"value": "Update Interaction Channel Participant",
					"action": "Update Interaction Channel Participant",
					"description": "Update an existing Channel Participant.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Interactions/{{$parameter[\"InteractionSid\"]}}/Channels/{{$parameter[\"ChannelSid\"]}}/Participants/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Interaction Channel",
					"value": "Fetch Interaction Channel",
					"action": "Fetch Interaction Channel",
					"description": "Fetch a Channel for an Interaction.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Interactions/{{$parameter[\"InteractionSid\"]}}/Channels/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Interaction Channel",
					"value": "Update Interaction Channel",
					"action": "Update Interaction Channel",
					"description": "Update an existing Interaction Channel.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Interactions/{{$parameter[\"InteractionSid\"]}}/Channels/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Interaction",
					"value": "Fetch Interaction",
					"action": "Fetch Interaction",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Interactions/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Web Channel",
					"value": "List Web Channel",
					"action": "List Web Channel",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/WebChannels"
						}
					}
				},
				{
					"name": "Create Web Channel",
					"value": "Create Web Channel",
					"action": "Create Web Channel",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/WebChannels"
						}
					}
				},
				{
					"name": "Delete Web Channel",
					"value": "Delete Web Channel",
					"action": "Delete Web Channel",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/WebChannels/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Web Channel",
					"value": "Fetch Web Channel",
					"action": "Fetch Web Channel",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/WebChannels/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Web Channel",
					"value": "Update Web Channel",
					"action": "Update Web Channel",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/WebChannels/{{$parameter[\"Sid\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/Channels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Channels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Channels<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Channels/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Flex chat channel resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Channels/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Channel"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Flex chat channel resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Channel"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Configuration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Configuration"
					]
				}
			}
		},
		{
			"displayName": "Ui Version",
			"name": "UiVersion",
			"description": "The Pinned UI version of the Configuration resource to fetch.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "UiVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Configuration"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Configuration"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/FlexFlows",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "Friendly Name",
			"name": "FriendlyName",
			"description": "The `friendly_name` of the Flex Flow resources to read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "FriendlyName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/FlexFlows",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/FlexFlows<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/FlexFlows/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Flex Flow resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/FlexFlows/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Flex Flow resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/FlexFlows/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Flex Flow resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/FlexFlows/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flex Flow"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Insights/Conversations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Conversations"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Conversations"
					]
				}
			}
		},
		{
			"displayName": "Segment Id",
			"name": "SegmentId",
			"description": "Unique Id of the segment for which conversation details needs to be fetched",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SegmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Conversations"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Conversations"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Conversations"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Conversations"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Conversations"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Insights/QM/Assessments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Assessments"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Assessments"
					]
				}
			}
		},
		{
			"displayName": "Segment Id",
			"name": "SegmentId",
			"description": "The id of the segment.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SegmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Assessments"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Assessments"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Assessments"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Assessments"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Assessments"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Assessments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Assessments"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Assessments"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Assessments<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Assessments"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Assessments"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Insights/QM/Assessments/Comments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Assessments Comment"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Assessments Comment"
					]
				}
			}
		},
		{
			"displayName": "Segment Id",
			"name": "SegmentId",
			"description": "The id of the segment.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SegmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Assessments Comment"
					]
				}
			}
		},
		{
			"displayName": "Agent Id",
			"name": "AgentId",
			"description": "The id of the agent.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "AgentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Assessments Comment"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Assessments Comment"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Assessments Comment"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Assessments Comment"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Assessments Comment"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Assessments/Comments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Assessments Comment"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Assessments Comment"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Assessments/Comments<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Assessments Comment"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Assessments Comment"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Assessments/{AssessmentId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Assessments"
					]
				}
			}
		},
		{
			"displayName": "Assessment Id",
			"name": "AssessmentId",
			"required": true,
			"description": "The id of the assessment to be modified",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Assessments"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Assessments"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Assessments/{AssessmentId}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Assessments"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Assessments"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Insights/QM/Categories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Categories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Categories<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Insights/QM/Categories/{CategoryId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "Category Id",
			"name": "CategoryId",
			"required": true,
			"description": "The ID of the category to be deleted",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Categories/{CategoryId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "Category Id",
			"name": "CategoryId",
			"required": true,
			"description": "The ID of the category to be update",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Categories/{CategoryId}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Questionnaires Category"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Insights/QM/Questionnaires",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "Include Inactive",
			"name": "IncludeInactive",
			"description": "Flag indicating whether to include inactive questionnaires or not",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeInactive",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Questionnaires",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Questionnaires<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Insights/QM/Questionnaires/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "Id",
			"required": true,
			"description": "The unique ID of the questionnaire",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Insights/QM/Questionnaires/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "Id",
			"required": true,
			"description": "The unique ID of the questionnaire",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Questionnaires/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "Id",
			"required": true,
			"description": "The unique ID of the questionnaire",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Questionnaires/{Id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Questionnaires"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Insights/QM/Questions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "Category Id",
			"name": "CategoryId",
			"description": "The list of category IDs",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "CategoryId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Questions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Questions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Insights/QM/Questions/{QuestionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "Question Id",
			"name": "QuestionId",
			"required": true,
			"description": "The unique ID of the question",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Questions/{QuestionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "Question Id",
			"name": "QuestionId",
			"required": true,
			"description": "The unique ID of the question",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/QM/Questions/{QuestionId}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Insights Questionnaires Question"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Insights/QM/Settings/AnswerSets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Insights Settings Answersets"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Insights Settings Answersets"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Insights Settings Answersets"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Insights/QM/Settings/CommentTags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Insights Settings Comment"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Insights Settings Comment"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Insights Settings Comment"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Insights/Segments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Segments"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Segments"
					]
				}
			}
		},
		{
			"displayName": "Reservation Id",
			"name": "ReservationId",
			"description": "The list of reservation Ids",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ReservationId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Segments"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Segments"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Segments"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Segments"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Insights Segments"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Insights/Segments/{SegmentId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Insights Segments"
					]
				}
			}
		},
		{
			"displayName": "Segment Id",
			"name": "SegmentId",
			"required": true,
			"description": "To unique id of the segment",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Insights Segments"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "Token",
			"description": "The Token HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Insights Segments"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Insights Segments"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Insights/Session",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Session"
					]
				}
			}
		},
		{
			"displayName": "Authorization",
			"name": "Authorization",
			"description": "The Authorization HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Session"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Insights Session"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Insights/UserRoles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Insights User Roles"
					]
				}
			}
		},
		{
			"displayName": "Authorization",
			"name": "Authorization",
			"description": "The Authorization HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Insights User Roles"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Insights User Roles"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Interactions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Interaction"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Interactions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Interaction"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Interaction"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Interactions/{InteractionSid}/Channels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel"
					]
				}
			}
		},
		{
			"displayName": "Interaction Sid",
			"name": "InteractionSid",
			"required": true,
			"description": "The unique string created by Twilio to identify an Interaction resource, prefixed with KD.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Interactions/{InteractionSid}/Channels/{ChannelSid}/Invites",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel Invite"
					]
				}
			}
		},
		{
			"displayName": "Interaction Sid",
			"name": "InteractionSid",
			"required": true,
			"description": "The Interaction SID for this Channel.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel Invite"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The Channel SID for this Participant.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel Invite"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel Invite"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel Invite"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel Invite"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel Invite"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Interactions/{InteractionSid}/Channels/{ChannelSid}/Invites",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Interaction Channel Invite"
					]
				}
			}
		},
		{
			"displayName": "Interaction Sid",
			"name": "InteractionSid",
			"required": true,
			"description": "The Interaction SID for this Channel.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Interaction Channel Invite"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The Channel SID for this Invite.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Interaction Channel Invite"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Interactions/{InteractionSid}/Channels/{ChannelSid}/Invites<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Interaction Channel Invite"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Interaction Channel Invite"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Interactions/{InteractionSid}/Channels/{ChannelSid}/Participants",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "Interaction Sid",
			"name": "InteractionSid",
			"required": true,
			"description": "The Interaction Sid for this channel.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The Channel Sid for this Participant.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Interactions/{InteractionSid}/Channels/{ChannelSid}/Participants",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "Interaction Sid",
			"name": "InteractionSid",
			"required": true,
			"description": "The Interaction Sid for the new Channel Participant.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The Channel Sid for the new Channel Participant.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Interactions/{InteractionSid}/Channels/{ChannelSid}/Participants<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Interactions/{InteractionSid}/Channels/{ChannelSid}/Participants/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "Interaction Sid",
			"name": "InteractionSid",
			"required": true,
			"description": "The Interaction Sid for this channel.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "Channel Sid",
			"name": "ChannelSid",
			"required": true,
			"description": "The Channel Sid for this Participant.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The unique string created by Twilio to identify an Interaction Channel resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Interactions/{InteractionSid}/Channels/{ChannelSid}/Participants/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Interaction Channel Participant"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Interactions/{InteractionSid}/Channels/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Interaction Channel"
					]
				}
			}
		},
		{
			"displayName": "Interaction Sid",
			"name": "InteractionSid",
			"required": true,
			"description": "The unique string created by Twilio to identify an Interaction resource, prefixed with KD.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Interaction Channel"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The unique string created by Twilio to identify an Interaction Channel resource, prefixed with UO.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Interaction Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Interaction Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Interactions/{InteractionSid}/Channels/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Interaction Channel"
					]
				}
			}
		},
		{
			"displayName": "Interaction Sid",
			"name": "InteractionSid",
			"required": true,
			"description": "The unique string created by Twilio to identify an Interaction resource, prefixed with KD.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Interaction Channel"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The unique string created by Twilio to identify an Interaction Channel resource, prefixed with UO.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Interaction Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Interactions/{InteractionSid}/Channels/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Interaction Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Interaction Channel"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Interactions/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Interaction"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Interaction resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Interaction"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Interaction"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/WebChannels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Web Channel"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Web Channel"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Web Channel"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Web Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Web Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/WebChannels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Web Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/WebChannels<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Web Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Web Channel"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/WebChannels/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Web Channel"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the WebChannel resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Web Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Web Channel"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/WebChannels/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Web Channel"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the WebChannel resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Web Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Web Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/WebChannels/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Web Channel"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the WebChannel resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Web Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/WebChannels/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Web Channel"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Web Channel"
					]
				}
			}
		},
];
