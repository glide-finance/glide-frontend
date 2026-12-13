export const GRAPH_API_PROFILE = process.env.REACT_APP_GRAPH_API_PROFILE
export const GRAPH_API_PREDICTION = process.env.REACT_APP_GRAPH_API_PREDICTION
export const GRAPH_API_LOTTERY = process.env.REACT_APP_GRAPH_API_LOTTERY
export const SNAPSHOT_VOTING_API = process.env.REACT_APP_SNAPSHOT_VOTING_API
export const SNAPSHOT_BASE_URL = process.env.REACT_APP_SNAPSHOT_BASE_URL
export const SNAPSHOT_API = `${SNAPSHOT_BASE_URL}/graphql`
export const SNAPSHOT_HUB_API = `${SNAPSHOT_BASE_URL}/api/message`
export const BITQUERY_API = 'https://graphql.bitquery.io'

// Optional services. Leave these unset while the hosted API is offline.
export const BRIDGE_FAUCET_API = process.env.REACT_APP_GLIDE_FAUCET_API
const analytics = process.env.REACT_APP_GLIDE_ANALYTICS_API
export const INFO_CLIENT = analytics && `${analytics}/subgraphs/name/glide/exchange`
export const BLOCKS_CLIENT = analytics && `${analytics}/subgraphs/name/glide/blocks`
