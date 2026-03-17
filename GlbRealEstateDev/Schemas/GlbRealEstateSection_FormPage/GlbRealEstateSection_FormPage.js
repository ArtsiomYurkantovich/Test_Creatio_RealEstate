define("GlbRealEstateSection_FormPage", /**SCHEMA_DEPS*/[]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/()/**SCHEMA_ARGS*/ {
	const OFFER_TYPE_IDS = {
		SALE: "d000923a-d666-409a-813a-b5e904a5f2fc",
		RENT: "e4894db3-4674-48a5-9c1f-fa5a6b38ffae"
	};
	
	function roundMoney(value) {
		return Math.round((value + Number.EPSILON) * 100) / 100;
	}
	
	function getLookupId(lookupValue) {
		if (!lookupValue) {
			return null;
		}
	
		return lookupValue.value;
	}
	
	function calculateCommission(price, offerType) {
		if (price == null || !offerType) {
			return 0;
		}
	
		const numericPrice = Number(price);
	
		if (Number.isNaN(numericPrice) || numericPrice < 0) {
			return 0;
		}
	
		const offerTypeId = getLookupId(offerType);
	
		if (offerTypeId === OFFER_TYPE_IDS.RENT) {
			return roundMoney(numericPrice * 0.5);
		}
	
		if (offerTypeId === OFFER_TYPE_IDS.SALE) {
			return roundMoney(numericPrice * 0.02);
		}
	
		return 0;
	}
	
	async function updateCommission(context) {
		const price = await context.PDS_GlbPrice;
		const offerType = await context.PDS_GlbRealEstateOfferType;
	
		context.PDS_GlbCommission = calculateCommission(price, offerType);
	}
	
	async function updateCreateViewingsButtonState(context) {
		const cardState = await context.CardState;
		const isProcessRunning = await context.IsCreateViewingsProcessRunning;
	
		context.IsCreateViewingsButtonDisabled =
			cardState === "add" ||
			cardState === "copy" ||
			isProcessRunning;
	}
	
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "remove",
				"name": "SideContainer"
			},
			{
				"operation": "remove",
				"name": "SideAreaProfileContainer"
			},
			{
				"operation": "merge",
				"name": "Tabs",
				"values": {
					"styleType": "default",
					"mode": "tab",
					"bodyBackgroundColor": "primary-contrast-500",
					"selectedTabTitleColor": "auto",
					"tabTitleColor": "auto",
					"underlineSelectedTabColor": "auto",
					"headerBackgroundColor": "auto",
					"allowToggleClose": true
				}
			},
			{
				"operation": "merge",
				"name": "GeneralInfoTabContainer",
				"values": {
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"visible": true,
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"alignItems": "stretch"
				}
			},
			{
				"operation": "merge",
				"name": "Feed",
				"values": {
					"dataSourceName": "PDS",
					"entitySchemaName": "GlbRealEstate"
				}
			},
			{
				"operation": "merge",
				"name": "AttachmentList",
				"values": {
					"columns": [
						{
							"id": "9c5c7609-eec0-4652-bd8b-cb31a133a013",
							"code": "AttachmentListDS_Name",
							"caption": "#ResourceString(AttachmentListDS_Name)#",
							"dataValueType": 28,
							"width": 200
						}
					]
				}
			},
			{
				"operation": "insert",
				"name": "RealEstateTypeComboBox",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 1,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_GlbRealEstateType",
					"ariaLabel": "",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"labelPosition": "auto",
					"controlActions": [],
					"listActions": [],
					"tooltip": "",
					"control": "$PDS_GlbRealEstateType"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AddRealEstateTypeRecordAction",
				"values": {
					"code": "addRecord",
					"type": "crt.ComboboxSearchTextAction",
					"icon": "combobox-add-new",
					"caption": "#ResourceString(AddRealEstateTypeRecordAction_caption)#",
					"clicked": {
						"request": "crt.CreateRecordFromLookupRequest",
						"params": {}
					}
				},
				"parentName": "RealEstateTypeComboBox",
				"propertyName": "listActions",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "OfferTypeComboBox",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 1,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_GlbRealEstateOfferType",
					"ariaLabel": "",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"labelPosition": "auto",
					"controlActions": [],
					"listActions": [],
					"tooltip": "",
					"control": "$PDS_GlbRealEstateOfferType"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "AddOfferTypeRecordAction",
				"values": {
					"code": "addRecord",
					"type": "crt.ComboboxSearchTextAction",
					"icon": "combobox-add-new",
					"caption": "#ResourceString(AddOfferTypeRecordAction_caption)#",
					"clicked": {
						"request": "crt.CreateRecordFromLookupRequest",
						"params": {}
					}
				},
				"parentName": "OfferTypeComboBox",
				"propertyName": "listActions",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GlbName",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.GlbName",
					"control": "$GlbName",
					"labelPosition": "auto"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "AreaNumberInput",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_GlbArea",
					"control": "$PDS_GlbArea",
					"readonly": false,
					"placeholder": "",
					"labelPosition": "auto",
					"tooltip": "",
					"min": 0
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "PriceCommissionGridContainer",
				"values": {
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"fitContent": true,
					"visible": true,
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"alignItems": "stretch"
				},
				"parentName": "GeneralInfoTab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "PriceNumberInput",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 1,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_GlbPrice",
					"control": "$PDS_GlbPrice",
					"readonly": false,
					"placeholder": "",
					"labelPosition": "auto",
					"tooltip": "",
					"min": 0
				},
				"parentName": "PriceCommissionGridContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CommissionNumberInput",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 1,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_GlbCommission",
					"control": "$PDS_GlbCommission",
					"readonly": true,
					"placeholder": "",
					"labelPosition": "auto",
					"tooltip": ""
				},
				"parentName": "PriceCommissionGridContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "CommentInput",
				"values": {
					"type": "crt.Input",
					"label": "$Resources.Strings.PDS_GlbComment",
					"control": "$PDS_GlbComment",
					"placeholder": "",
					"tooltip": "",
					"readonly": false,
					"multiline": false,
					"labelPosition": "auto"
				},
				"parentName": "GeneralInfoTab",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ViewingsExpansionPanel",
				"values": {
					"type": "crt.ExpansionPanel",
					"tools": [],
					"items": [],
					"title": "#ResourceString(ExpansionPanel_oapoion_title)#",
					"toggleType": "material",
					"togglePosition": "before",
					"expanded": true,
					"labelColor": "auto",
					"fullWidthHeader": false,
					"titleWidth": 20,
					"padding": {
						"top": "small",
						"bottom": "small",
						"left": "none",
						"right": "none"
					},
					"fitContent": true,
					"visible": true,
					"alignItems": "stretch"
				},
				"parentName": "GeneralInfoTab",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ViewingsToolbarContainer",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 24px)",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": 0
					},
					"styles": {
						"overflow-x": "hidden"
					},
					"items": []
				},
				"parentName": "ViewingsExpansionPanel",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ViewingsToolbarActions",
				"values": {
					"type": "crt.FlexContainer",
					"direction": "row",
					"gap": "none",
					"alignItems": "center",
					"items": [],
					"layoutConfig": {
						"colSpan": 1,
						"column": 1,
						"row": 1,
						"rowSpan": 1
					}
				},
				"parentName": "ViewingsToolbarContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AddViewingButton",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(GridDetailAddBtn_caption)#",
					"icon": "add-button-icon",
					"iconPosition": "only-icon",
					"color": "default",
					"size": "medium",
					"clicked": {
						"request": "crt.CreateRecordRequest",
						"params": {
							"entityName": "GlbRealEstateViewing",
							"defaultValues": [
								{
									"attributeName": "GlbComment",
									"value": null
								},
								{
									"attributeName": "GlbOwner",
									"value": null
								},
								{
									"attributeName": "GlbPotentialCustomer",
									"value": null
								},
								{
									"attributeName": "GlbRealEstate",
									"value": "$Id"
								},
								{
									"attributeName": "GlbViewingDateTime",
									"value": null
								}
							]
						}
					},
					"visible": true,
					"clickMode": "default"
				},
				"parentName": "ViewingsToolbarActions",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "RefreshViewingsButton",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(GridDetailRefreshBtn_caption)#",
					"icon": "reload-icon",
					"iconPosition": "only-icon",
					"color": "default",
					"size": "medium",
					"clicked": {
						"request": "crt.LoadDataRequest",
						"params": {
							"config": {
								"loadType": "reload"
							},
							"dataSourceName": "RealEstateViewingsDS"
						}
					}
				},
				"parentName": "ViewingsToolbarActions",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "CreateViewingsButton",
				"values": {
					"type": "crt.Button",
					"caption": "Create viewings",
					"icon": "add-button-icon",
					"color": "primary",
					"size": "medium",
					"disabled": "$IsCreateViewingsButtonDisabled",
					"clicked": {
						"request": "glb.RunCreateViewingsProcessRequest"
					}
				},
				"parentName": "ViewingsToolbarActions",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ViewingsSettingsButton",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(GridDetailSettingsBtn_caption)#",
					"icon": "actions-button-icon",
					"iconPosition": "only-icon",
					"color": "default",
					"size": "medium",
					"clickMode": "menu",
					"menuItems": []
				},
				"parentName": "ViewingsToolbarActions",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ExportViewingsDataMenuItem",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(GridDetailExportDataBtn_caption)#",
					"icon": "export-button-icon",
					"color": "default",
					"size": "medium",
					"clicked": {
						"request": "crt.ExportDataGridToExcelRequest",
						"params": {
							"viewName": "ViewingsDataGrid"
						}
					}
				},
				"parentName": "ViewingsSettingsButton",
				"propertyName": "menuItems",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ImportViewingsDataMenuItem",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(GridDetailImportDataBtn_caption)#",
					"icon": "import-button-icon",
					"color": "default",
					"size": "medium",
					"clicked": {
						"request": "crt.ImportDataRequest",
						"params": {
							"entitySchemaName": "GlbRealEstateViewing"
						}
					}
				},
				"parentName": "ViewingsSettingsButton",
				"propertyName": "menuItems",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ViewingsSearchFilter",
				"values": {
					"type": "crt.SearchFilter",
					"placeholder": "#ResourceString(GridDetailSearchFilter_placeholder)#",
					"iconOnly": true,
					"_filterOptions": {
						"expose": [
							{
								"attribute": "ViewingsSearchFilter_ViewingsDataGrid",
								"converters": [
									{
										"converter": "crt.SearchFilterAttributeConverter",
										"args": [
											"ViewingsDataGrid"
										]
									}
								]
							}
						],
						"from": [
							"ViewingsSearchFilter_SearchValue",
							"ViewingsSearchFilter_FilteredColumnsGroups"
						]
					}
				},
				"parentName": "ViewingsToolbarActions",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "ViewingsGridContainer",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 32px)",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": 0
					},
					"styles": {
						"overflow-x": "hidden"
					},
					"items": []
				},
				"parentName": "ViewingsExpansionPanel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ViewingsDataGrid",
				"values": {
					"type": "crt.DataGrid",
					"layoutConfig": {
						"colSpan": 2,
						"column": 1,
						"row": 1,
						"rowSpan": 6
					},
					"features": {
						"rows": {
							"selection": {
								"enable": true,
								"multiple": true
							},
							"numeration": true
						}
					},
					"items": "$ViewingsDataGrid",
					"primaryColumnName": "RealEstateViewingsDS_Id",
					"columns": [
						{
							"id": "d81596e4-4c74-86cb-ae9d-9bbf3f922faa",
							"code": "RealEstateViewingsDS_GlbOwner",
							"caption": "#ResourceString(GridDetail_Owner)#",
							"dataValueType": 10
						},
						{
							"id": "72cc21b1-870e-0dc6-1859-af491bdd6739",
							"code": "RealEstateViewingsDS_GlbPotentialCustomer",
							"caption": "#ResourceString(GridDetail_PotentialCustomer)#",
							"dataValueType": 10,
							"width": 200
						},
						{
							"id": "4dbaba1d-9af7-42b1-d529-aed6a47f63fb",
							"code": "RealEstateViewingsDS_GlbViewingDateTime",
							"caption": "#ResourceString(GridDetail_ViewingDateTime)#",
							"dataValueType": 7
						},
						{
							"id": "bdbd9e87-2fa5-4d3b-1649-3b67ccad428c",
							"code": "RealEstateViewingsDS_GlbComment",
							"caption": "#ResourceString(GridDetail_Comment)#",
							"dataValueType": 29
						}
					],
					"placeholder": false,
					"visible": true,
					"fitContent": true
				},
				"parentName": "ViewingsGridContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ButtonPrintReport",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(ButtonPrintReport_caption)#",
					"color": "default",
					"disabled": false,
					"size": "large",
					"iconPosition": "only-text",
					"visible": true,
					"clicked": {
						"request": "crt.PrintablesRequest",
						"params": {
							"dataSourceName": "PDS"
						}
					},
					"clickMode": "default"
				},
				"parentName": "GeneralInfoTab",
				"propertyName": "items",
				"index": 4
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfigDiff: /**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [
					"attributes"
				],
				"values": {
					"IsCreateViewingsButtonDisabled": {
						"value": true
					},
					"IsCreateViewingsProcessRunning": {
						"value": false
					},
					"GlbName": {
						"modelConfig": {
							"path": "PDS.GlbName"
						}
					},
					"PDS_GlbRealEstateType": {
						"modelConfig": {
							"path": "PDS.GlbRealEstateType"
						}
					},
					"PDS_GlbRealEstateType_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_GlbRealEstateOfferType": {
						"modelConfig": {
							"path": "PDS.GlbRealEstateOfferType"
						}
					},
					"PDS_GlbRealEstateOfferType_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_GlbPrice": {
						"modelConfig": {
							"path": "PDS.GlbPrice"
						},
						"validators": {
							"NonNegativeNumber": {
								"type": "glb.NonNegativeNumber",
								"params": {
									"message": "#ResourceString(PriceNegativeMessage)#"
								}
							}
						}
					},
					"PDS_GlbCommission": {
						"modelConfig": {
							"path": "PDS.GlbCommission"
						}
					},
					"PDS_GlbArea": {
						"modelConfig": {
							"path": "PDS.GlbArea"
						},
						"validators": {
							"NonNegativeNumber": {
								"type": "glb.NonNegativeNumber",
								"params": {
									"message": "#ResourceString(AreaNegativeMessage)#"
								}
							}
						}
					},
					"PDS_GlbComment": {
						"modelConfig": {
							"path": "PDS.GlbComment"
						}
					},
					"ViewingsDataGrid": {
						"isCollection": true,
						"modelConfig": {
							"path": "RealEstateViewingsDS",
							"filterAttributes": [
								{
									"name": "ViewingsSearchFilter_ViewingsDataGrid",
									"loadOnChange": true
								},
								{
									"loadOnChange": true,
									"name": "ViewingsDataGrid_PredefinedFilter"
								}
							],
							"sortingConfig": {
								"default": [
									{
										"direction": "asc",
										"columnName": "GlbPotentialCustomer"
									}
								]
							}
						},
						"viewModelConfig": {
							"attributes": {
								"RealEstateViewingsDS_GlbOwner": {
									"modelConfig": {
										"path": "RealEstateViewingsDS.GlbOwner"
									}
								},
								"RealEstateViewingsDS_GlbPotentialCustomer": {
									"modelConfig": {
										"path": "RealEstateViewingsDS.GlbPotentialCustomer"
									}
								},
								"RealEstateViewingsDS_GlbViewingDateTime": {
									"modelConfig": {
										"path": "RealEstateViewingsDS.GlbViewingDateTime"
									}
								},
								"RealEstateViewingsDS_GlbComment": {
									"modelConfig": {
										"path": "RealEstateViewingsDS.GlbComment"
									}
								},
								"RealEstateViewingsDS_Id": {
									"modelConfig": {
										"path": "RealEstateViewingsDS.Id"
									}
								}
							}
						}
					},
					"ViewingsDataGrid_PredefinedFilter": {
						"value": null
					}
				}
			},
			{
				"operation": "merge",
				"path": [
					"attributes",
					"Id",
					"modelConfig"
				],
				"values": {
					"path": "PDS.Id"
				}
			}
		]/**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/,
		modelConfigDiff: /**SCHEMA_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [],
				"values": {
					"primaryDataSourceName": "PDS",
					"dependencies": {
						"RealEstateViewingsDS": [
							{
								"attributePath": "GlbRealEstate",
								"relationPath": "PDS.Id"
							}
						]
					}
				}
			},
			{
				"operation": "merge",
				"path": [
					"dataSources"
				],
				"values": {
					"PDS": {
						"type": "crt.EntityDataSource",
						"config": {
							"entitySchemaName": "GlbRealEstate"
						},
						"scope": "page"
					},
					"RealEstateViewingsDS": {
						"type": "crt.EntityDataSource",
						"scope": "viewElement",
						"config": {
							"entitySchemaName": "GlbRealEstateViewing",
							"attributes": {
								"GlbOwner": {
									"path": "GlbOwner"
								},
								"GlbPotentialCustomer": {
									"path": "GlbPotentialCustomer"
								},
								"GlbViewingDateTime": {
									"path": "GlbViewingDateTime"
								},
								"GlbComment": {
									"path": "GlbComment"
								}
							}
						}
					}
				}
			}
		]/**SCHEMA_MODEL_CONFIG_DIFF*/,
		handlers: /**SCHEMA_HANDLERS*/[
			{
				request: "crt.HandleViewModelInitRequest",
				handler: async (request, next) => {
					if (next) {
						await next.handle(request);
					}
		
					const context = request.$context;
					await updateCommission(context);
					await updateCreateViewingsButtonState(context);
				}
			},
			{
				request: "crt.HandleViewModelAttributeChangeRequest",
				handler: async (request, next) => {
					if (next) {
						await next.handle(request);
					}
		
					const context = request.$context;
					const { attributeName } = request;
		
					if (attributeName === "PDS_GlbPrice" || attributeName === "PDS_GlbRealEstateOfferType") {
						await updateCommission(context);
					}
		
					if (attributeName === "IsCreateViewingsProcessRunning") {
						await updateCreateViewingsButtonState(context);
					}
				}
			},
			{
				request: "glb.RunCreateViewingsProcessRequest",
				handler: async (request, next) => {
					const context = request.$context;
					const realEstateId = await context.Id;
		
					if (!realEstateId) {
						return;
					}
		
					context.IsCreateViewingsProcessRunning = true;
					await updateCreateViewingsButtonState(context);
		
					try {
						await context.executeRequest({
							type: "crt.RunBusinessProcessRequest",
							processName: "GlbCreateRealEstateViewingsProcess",
							processParameters: {
								RealEstateId: realEstateId
							},
							$context: context
						});
		
						await context.executeRequest({
							type: "crt.LoadDataRequest",
							$context: context,
							config: {
								loadType: "reload"
							},
							dataSourceName: "RealEstateViewingsDS"
						});
					} finally {
						context.IsCreateViewingsProcessRunning = false;
						await updateCreateViewingsButtonState(context);
					}
		
					if (next) {
						return next.handle(request);
					}
				}
			}
		]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{
		}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{
			"glb.NonNegativeNumber": {
				"validator": function(config) {
					return function(control) {
						const value = control.value;
		
						if (value == null) {
							return null;
						}
		
						return value >= 0
							? null
							: {
								"glb.NonNegativeNumber": {
									message: config.message
								}
							};
					};
				},
				"params": [
					{
						"name": "message"
					}
				],
				"async": false
			}
		}/**SCHEMA_VALIDATORS*/
	};
});