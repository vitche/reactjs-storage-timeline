import React from 'react'

interface PropsType {
  urlDb: string
  setUrlDb: any
  getSchema: () => Promise<void>
}

const ConnectDB = ({urlDb, setUrlDb, getSchema}: PropsType) => {
  return (
    <div className="connect-cont">
          <div className="widget-title">Connect to your database</div>
          <div className="connect-row">
            <input
              placeholder="Enter the database URL"
              type="text"
              value={urlDb}
              onChange={(e) => setUrlDb(e.target.value)}
            />
            <button onClick={getSchema}>Connect</button>
          </div>
        </div>
  )
}

export default ConnectDB
