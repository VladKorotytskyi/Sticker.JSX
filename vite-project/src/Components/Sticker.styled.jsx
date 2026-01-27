import styled from "styled-components";

export const List = styled.ul`
  display: flex;
  padding: 0px;
  margin: 0;
  gap: 10px;
`;

export const Text = styled.p`
    font-size: 24px;
`
export const Item = styled.li`
    border: 1px solid black;
    transition-duration: 200ms;
    &:hover{
        border: 3px solid black;
    }
`

