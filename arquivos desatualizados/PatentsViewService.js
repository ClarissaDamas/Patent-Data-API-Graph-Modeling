import axios from 'axios'
// axios = require("axios")
import {v4 as uuid} from 'uuid';
// uuid = require("uuid")

const KEY = ' 374qR0uh.J3lpqIoLxuFR2kBbb2L6m7I77yahHKuw';

export const DataService = {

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
      "Inventor"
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
      "inventor_last_name", 
      "inventor_first_name", 
      "inventor_country",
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
      
  


      
    ]


  },
  getImageResultProps: (relation) => {
    if (!DataService.propsDict[relation]){
      return [relation];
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
          case "Assignee":
              copiedItem.xplain_props = {
                  id: uuid(),
                  label_prop: "assignee_organization",
                  id_prop: "assignee_id",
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

  listRelations: async(types)=>{
    let relations = []
    for(let type of types){
      if(!DataService.propsDict[type]){
        continue;
      }
      relations =  relations.concat(
        DataService.propsDict[type].map(r => (
          {
              id: r, 
              text: r, 
              xplain_props:{
              node_type: "Xplain::SchemaRelation"
              }
          }
        ))
      );
    }
    return relations;
  },

  domain: async(nodes, relation_id)=>{


  },
  is_entity_relation: (relationId) =>{
    return DataService.propsDict[relationId];

  },

  image: async(nodes, relation_id)=>{
      
    var options = {
        method: 'GET',
        url: 'https://api.patentsview.org/patents/query',
        params: {
            q: `{"patent_number":${JSON.stringify(nodes)}}`,
            f: `${JSON.stringify(DataService.getImageResultProps(relation_id))}`
            
        },
        headers: {
          'Authorization': KEY,
          accept: 'application/json',
        
        }
      };
      console.log("Options: ", JSON.stringify(options));
    let rs = await axios.default.request(options);
      
    let extension = []
    if (DataService.is_entity_relation(relation_id)){
      for(let p of rs.data.patents){
        let relatedItemsList = Object.values(p)[0];
        for(let imageItem of relatedItemsList){
          extension.push(DataService.imageParser(relation_id, imageItem));
        
        }
      }
      
    } else {
      for (let pResult of rs.data.patents){
        for (let rel of Object.values(pResult)){
          extension.push(DataService.imageParser(relation_id, rel));
        }
      }
    }
    
    let resultSet = {
    id: uuid(),
    text: `Image("${relation_id}")`,
    extension: extension,
    }
    return resultSet;

  },
  

}
