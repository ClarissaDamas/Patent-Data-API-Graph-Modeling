require("dotenv").config();
require('axios')
// axios = require("axios")
require('uuid');
// uuid = require("uuid")

const KEY = process.env.key;

//data service seria a conexao com patents view

export const DataService = { //no momento

  propsDict: {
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
      "Assignee",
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


  },
  getImageResultProps: (relation) => {
    if (!DataService.propsDict[relation]){
      return [];
    }

    return DataService.propsDict[relation];

  },

  imageParser: (relation, imageItem) => {
      
      let copiedItem = JSON.parse(JSON.stringify(imageItem));

      if (typeof copiedItem !== "object"){
          return {
              id: copiedItem,
              text: copiedItem,
              xplain_props:{
                  id: uuid(),
                  label_prop: "text",
                  id_prop: "id",
                  node_type: "Literal",
                  type: "String"
              }
          }

      }

      switch (relation) {
          case "assigenees_at_grant":
              copiedItem.xplain_props = {
                  id: uuid(),
                  label_prop: "organization",
                  id_prop: "assignee",
                  node_type: "Entity",
                  type: "Assignee"
              }
              
              break;
      
          default:
            let inferedLabelProp = Object.keys(copiedItem).filter(k=>k.includes("text") || k.includes("title") || k.includes("name"))[0] || Object.keys(copiedItem)[0];
            copiedItem.xplain_props = {
                id: uuid(),
                label_prop: inferedLabelProp,
                id_prop: Object.keys(copiedItem)[0],
            }
            return copiedItem
            break;
      }
      return copiedItem;
      
  },
  
  nodeParser: (patentResult) => {
    let patentCopy = JSON.parse(JSON.stringify(patentResult));
    patentCopy.xplain_props = {
      id: uuid(), 
      id_prop: "patent_id",
      label_prop: "patent_title", 
      node_type: "Xplain::Node", 
      type: "Patent"
    }
    return patentCopy;
  },

  keywordSearch: async(keywordPhrase)=>{
    if (!keywordPhrase){
        return null;
    }

    var options = {
      method: 'GET',
      url: 'https://api.patentsview.org/patents/query',
      params: {q: `{"patent_title": "${keywordPhrase}"}`},
      headers: {
        'Authorization': KEY,
        accept: 'application/json',
  
      }
    };
  
    let rs = await axios.default.request(options);

    let resultSet = {
      id: uuid(),
      text: `Search("${keywordPhrase}")`,
      extension: rs.data.patents.map(p=>DataService.nodeParser(p))
    }
    
    return resultSet;
  },

  listRelations: async(type)=>{
    
    if(!DataService.propsDict[type]){
        return [];

    }

    let relations =  DataService.propsDict[type].map(r => (
        {
            id: r, 
            text: r, 
            xplain_props:{
            node_type: "Xplain::SchemaRelation"
            }
        }
    ));

    
    return relations;
  },

  domain: async(nodes, relation_id)=>{


  },
//recebe comjuneto de nos do neo4j
  image: async(nodes, relation_id)=>{
      
    var options = {
        method: 'GET', //monta consulta do patents view
        url: 'https://api.patentsview.org/patents/query',
        params: {
            q: `{"patent_number":${JSON.stringify(nodes)}}`, //vetor de nos e parametros
            f: `${JSON.stringify(DataService.getImageResultProps(relation_id))}` //aqui entra a questao de relacoes, o f seria de field
            //Os campos que eu quero sao os compos do objeto que esta relacionado (relation_id), entao se eu colocar asignee como parametro ele vai passar 
            
        },
        headers: {
          'Authorization': KEY, //chave da API
          accept: 'application/json', //tipo de requicusao
        
        }
      };

    let rs = await axios.default.request(options);
    console.log(rs.body);
    let resultSet = {
    id: uuid(),
    text: `Image("${relation_id}")`,
    extension: rs.data.patents,//.map(p=>DataService.imageParser(relation_id, p[relation_id]))
    }
    return resultSet;

  },
  

}
