    /*
        Home.tsx의 화면에서 실질적으로 Rocket의 정보를 보여주는 컴포넌트
        절달되는 props는 컴포넌트의 매개변수에서 받아줄 수 있음
    */
import type { Rocket } from "../Pages/Home.tsx";

    function RocketCard({data}:{data: Rocket}) {

    return <>
        {data.name}
    </>
}
export default RocketCard;