import type { Rocket } from "../Pages/Home.tsx";
import { Link } from "react-router";
import styled from "styled-components";

/*
    Home.tsx의 화면에서 실질적으로 Rocket의 정보를 보여주는 컴포넌트
    절달되는 props는 컴포넌트의 매개변수에서 받아줄 수 있음
*/

/********스타일링************/
const Card=styled(Link)`
    width: calc((100% - 60px)/4);
    padding: 20px;
    box-sizing: border-box;
    border-radius: 20px;
    text-decoration: none;
    color: #222;
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
    transition: all 0.5s ease;
    opacity: 0.7;
    
    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 10px 22px rgba(0, 0, 0, 0.12);
        opacity: 1;
    }
`;
const Title=styled.h3`
    margin-bottom: 10px;
`;
const Country=styled.div`
    font-size: 14px;
    color: #777;
`;

    function RocketCard({data}:{data: Rocket}) {

    return <Card to={`/rocket/${data.id}`}>
        <Title>{data.name}</Title>
        <Country>{data.country}</Country>
    </Card>
}
export default RocketCard;