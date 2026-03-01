require("dotenv").config();
(async() => {
    const neo4j = require('neo4j-driver')
    
    const uri = process.env.uri_neo4j;
    const user = process.env.user_neo4j;
    const password = process.env.password_neo4j;
    
    const driver = neo4j.driver(uri, neo4j.auth.basic(user, password))
    const session = driver.session()
   
    // o nome das variaveis acima devem se manter para fins de nao prejudicar o andamento do codigo, ja que esta conectada a outros arquivos, os nomes das variaveis abaixo podem ser trocadas
    
    const number2 = 'BR 10 2021 017745 4'
    const titulo2  = 'DESCONTAMINAÇÃO DE AGUA POR LUZ UV-C COM PAINEL SOLAR FOTOVOLTAICO'

    // as outras propriedades relacionadas ao numero serao conectadas pelo proprio patentsView, e para isso precisa unir ambos os codigos, pois a propriedade encontrada sera criada e adicionada na database do neo4j// 

    try {

      // To learn more about the Cypher syntax, see https://neo4j.com/docs/cypher-manual/current/
      // The Reference Card is also a good resource for keywords https://neo4j.com/docs/cypher-refcard/current/
      const writeQuery = `CREATE (p:Patent {number: $number2, titulo: $titulo2 }) RETURN p`
   
      // Write transactions allow the driver to handle retries and transient errors
      const writeResult = await session.writeTransaction(tx =>
        tx.run(writeQuery, { number2, titulo2 })
      )
      writeResult.records.forEach(record => {
        const Patent1Node = record.get('p')
        console.log(
          `Created number : ${Patent1Node.properties.number}`
        )
      })

   // o codigo acima aparece no terminal para mostrar que foi criado um novo no\propriedade, caso este ja exista ocorrera o run com o codigo abaixo, e no lugar de retornar que criou um no, ira retornar que encontrou um no(ou propriedade) // 

      const readQuery = `MATCH (p:Patent)
                         WHERE p.number = $Patentnumber
                         RETURN p.number AS number`
      const readResult = await session.readTransaction(tx =>
        tx.run(readQuery, { Patentnumber: number2 })
      )
      readResult.records.forEach(record => {
        console.log(`Found Patent: ${record.get('number')}`)
      })
    } catch (error) {
      console.error('Something went wrong: ', error)
    } finally {
      await session.close()
    }
   
    // Don't forget to close the driver connection when you're finished with it
    await driver.close()
   })();