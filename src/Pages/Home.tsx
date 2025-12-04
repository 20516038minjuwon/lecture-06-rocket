import { useEffect, useState } from "react";
import styled from "styled-components";
import RocketCard from "../Components/RocketCard.tsx";
    /*
        1. typescript 이므로 받아오는 데이터에 대한 타입입력
   */
export type Rocket={
    id: string,
    name: string,
    description: string,
    active: boolean,
    cost_per_launch:number,
    country:string,
    flickr_images: string[],
}

/************스타일링***************/

const Header=styled.div`
    padding: 40px 24px;
    background-color: #4f46e5;
    color: white;
    text-align: center;
`;
const HeaderTitle=styled.h1`
    margin: 0;
    font-size: 40px;
    font-weight: bold;
`;
const Wrapper=styled.div`
    padding: 32px 24px;
`;
const FlexList=styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    box-sizing: border-box;
`;

function Home (){
    /*
        2. state를 무엇을 잡아서 해야하는가 ?
        -> loading, rockets로 잡음
    */
    const[loading,setLoading]=useState(true);
    const[rockets,setRockets]=useState<Rocket[]>([]);

    /*
       3. fetch 작업에 대한 코드 작성
       글목록을 받아오는 API : https://api.spacexdata.com/v4/rockets
       fetch -> javascript 기본함수. import 불필요하는 비동기 함수
       fetch().then().then() 형식의 메소드 체인

       초기 렌더링 때, 일단 실행이 되지 않고 렌더링이 끝난 후 실행
       useEffect로 감싸주면 안에 기록한 것은 state의 변경 때 발생되는 리렌더링과 별개로 동작
       다시 실행되는 조건은 [] (의존성) 안에 있는 것이 변경되었을 때만
    */
    useEffect(()=>{
        fetch("https://api.spacexdata.com/v4/rockets")
            .then(res=>res.json())
            .then((data:Rocket[])=>{
                setRockets(data);
                setLoading(false);
            })
    },[])
    /*
      4. 화면 출력 코드 작성
   */
    return<>
        <Header>
            <HeaderTitle>🚀 SpaceX Rocket Archive</HeaderTitle>
        </Header>
        <Wrapper>
            {loading? <div>Loading...</div> : (<FlexList>
                {rockets.map((rocket,index)=>{
                    return <RocketCard key={index} data ={rocket}/>
                })}
            </FlexList>)}
        </Wrapper>
    </>
}

export default Home;