import 'regenerator-runtime/runtime'
import validator from 'validator';
import {DataService} from '../services/PatentsViewService';

test("test keyword search", async ()=>{ //ok
    
    let result = await DataService.keywordSearch("Hitch");

    expect(result.extension.length).toBe(16)

});

test("test empty keyword search", async ()=>{ //ok
    
    let result = await DataService.keywordSearch("");

    expect(result).toBe(null);

});


test("list relations by type", async ()=> { //no
    let patentRelations = [
        "patent_number",
        "patent_title",
        "patent_date",
        "patent_type",
        "patent_country",
        "patent_year",
        "patent_abstract",
        "patent_kind",
        "patent_num_foreign_documents_cited",
        "patent_num_us_applications_cited",
        "patent_num_us_patents_cited",
        "patent_num_total_documents_cited",
        "patent_num_times_cited_by_us_patents",
        "patent_earliest_application_date",
        "patent_patent_processing_days",
        "patent_uspc_current_mainclass_average_patent_processing_days",
        "patent_cpc_current_group_average_patent_processing_days",
        "patent_term_extension",
        "patent_detail_desc_length",
        "Assignee",
        "Inventor"
        
    ];

    let assingeeRelations = [
        "assignee_id",
        "assignee_first_seen_date",
        "assignee_last_seen_date",
        "assignee_lastknown_city",
        "assignee_lastknown_country",
        "assignee_lastknown_latitude",
        "assignee_lastknown_longitude",
        "assignee_lastknown_state",
        "assignee_first_name",
        "assignee_last_name",
        "assignee_total_num_inventors",
        "assignee_total_num_patents",
        "assignee_organization",
        "assignee_type",
    ];


    let inventorRelations = [
        "inventor_id",
        "inventor_name_first",
        "inventor_name_last",
        "inventor_lastknown_city",
        "inventor_lastknown_state",
        "inventor_lastknown_country",
        "inventor_first_seen_date",
        "inventor_last_seen_date",
        "inventor_num_assignees",
        "inventor_num_patents",
        "inventor_years_active",
        
    ];

    let relation_nodes = await DataService.listRelations(["Patent"]);
    let relation_ids = relation_nodes.map(rnode=>rnode.id);
    expect(relation_ids).toEqual(patentRelations);
    
    relation_nodes = await DataService.listRelations(["Assignee"]);
    relation_ids = relation_nodes.map(rnode=>rnode.id);
    expect(relation_ids).toEqual(assingeeRelations);

    relation_nodes = await DataService.listRelations(["Inventor"]);
    relation_ids = relation_nodes.map(rnode=>rnode.id);
    expect(relation_ids).toEqual(inventorRelations);


});

test("list relations by empty type", async ()=> { //ok
    expect(await DataService.listRelations([""])).toEqual([]);
});

test("list relations by unexistent type", async ()=> { //ok
    expect(await DataService.listRelations(["Whatever"])).toEqual([]);

});

test("list patent_title image", async()=>{ //ok
    let expected_results = [
        "Devices for real-time polymerase chain reaction",
        "Method for syngas clean-up of semi-volatile organic compounds with metal removal"
    ]
    let results = await DataService.image(["10006861","10011482"], "patent_title");

    expect(results.extension.map(r=>r.text)).toEqual(expected_results);
});


test("list assigenees_at_grant image", async()=>{ //no
    let expected_results =  [
        {
            "assignee_first_name": null, 
            "assignee_first_seen_date": "1976-02-24", 
            "assignee_id": "7a620069-1436-428e-96b2-a31ca45ef2ff", 
            "assignee_key_id": "28919", 
            "assignee_last_name": null, 
            "assignee_last_seen_date": "2021-11-09", 
            "assignee_lastknown_city": "La Vista", 
            "assignee_lastknown_country": "US", 
            "assignee_lastknown_latitude": "41.1779",
            "assignee_lastknown_longitude": "-96.0866", 
            "assignee_lastknown_state": "NE", 
            "assignee_organization": "STRECK, INC.", 
            "assignee_total_num_inventors": "42", 
            "assignee_total_num_patents": "76", 
            "assignee_type": "2", 
            "xplain_props": {
                "id": "test_id", 
                "id_prop": "assignee_id", 
                "label_prop": "assignee_organization", 
                "node_type": "Entity", 
                "type": "Assignee"
            }
        }, 
        {
            "assignee_first_name": null, 
            "assignee_first_seen_date": "2009-05-12", 
            "assignee_id": "65188cf0-856f-48a1-823e-789f0a91eac3", 
            "assignee_key_id": "16466", 
            "assignee_last_name": null, 
            "assignee_last_seen_date": "2021-12-28",
            "assignee_lastknown_city": "Baltimore", 
            "assignee_lastknown_country": "US", 
            "assignee_lastknown_latitude": "39.2848", 
            "assignee_lastknown_longitude": "-76.6205", 
            "assignee_lastknown_state": "MD", 
            "assignee_organization": "ThermoChem Recovery International, Inc.", 
            "assignee_total_num_inventors": "18", 
            "assignee_total_num_patents": "43", 
            "assignee_type": "2", 
            "xplain_props": {
                "id": "test_id", 
                "id_prop": "assignee_id", 
                "label_prop": "assignee_organization", 
                "node_type": "Entity", 
                "type": "Assignee"
            }
        }
    ]

    let results = await DataService.image(["11075518","10011482"], "Assignee");
    for(let p of results.extension){ p.xplain_props.id = "test_id"}
    console.log("Resultados: ", JSON.stringify(results.extension));
    expect(results.extension).toEqual(expected_results);
});

test("list inventor image", async()=>{ //ok
    

    let expected_results = {
        "id":"test_id",
        "text":"Image(\"Inventor\")",
        "extension":[
            {
                "inventor_id":"fl:f._ln:capp-1",
                "inventor_last_name":"Capp",
                "inventor_first_name":"F. William",
                "inventor_country":"US",
                "inventor_key_id":"84854",
                "xplain_props":{
                    "id":"test_id",
                    "label_prop":"inventor_last_name",
                    "id_prop":"inventor_id"
                }
            },                    
            {
                "inventor_id":"fl:wi_ln:driscoll-4",
                "inventor_last_name":"Driscoll",
                "inventor_first_name":"William J.",
                "inventor_country":"US",
                "inventor_key_id":"449114",
                "xplain_props":{
                    "id":"test_id",
                    "label_prop":"inventor_last_name",
                    "id_prop":"inventor_id"
                }
            }
        ]
    }

    let results = await DataService.image(["11075518"], "Inventor");
    console.log("Resultados: ", JSON.stringify(results.extension));
    results.id = "test_id"
    for(let p of results.extension){ p.xplain_props.id = "test_id"}

    
    expect(results).toEqual(expected_results);
});
