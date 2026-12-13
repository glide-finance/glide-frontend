import styled from 'styled-components'

const StyledPage = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: clamp(12px, 5vh, 56px) 12px 40px;
  min-height: calc(100vh - 124px);
  background: radial-gradient(330px 310px at calc(50% - 100px) 320px, #f2ad6c77, transparent),
    radial-gradient(330px 290px at calc(50% + 100px) 300px, #48b9ff88, transparent);
`

export default StyledPage
