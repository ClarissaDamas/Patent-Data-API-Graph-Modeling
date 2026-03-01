require("dotenv").config();
let axios = require("axios");
let nodes = ["10006861","10011482"];
let relation_id = "assignee_id, ";
const KEY = process.env.key;
const propsDict = {
    Patent: [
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
      "assigenees_at_grant",
      "inventors_at_grant",
      "cpc_current"
    ],
    Assignee: [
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
    ],
    Inventor: [
      "inventor_id",
      "name_first",
      "name_last",
      "lastknown_city",
      "lastknown_state",
      "lastknown_country",
      "first_seen_date",
      "last_seen_date",
      "num_assignees",
      "num_patents",
      "years_active",
      "inventor_years",
    ]


}

//acima os campos que estavam na relacao de assignee, mais informacoes do xplain

var options = {
    method: 'GET',
    url: 'https://api.patentsview.org/patents/query',
    params: {
        q: `{"patent_number":${JSON.stringify(["10757852"])}}`, //
        f: `${JSON.stringify(propsDict.Assignee)}`
        
    },
    headers: {
      'Authorization': KEY,
      accept: 'application/json',
    
    }
  };

let rs = await axios.default.request(options);