import { useEffect, useState } from "react";
import type { Rocket } from "./Home.tsx";
import { Link, useParams } from "react-router";
import styled from "styled-components";

/*************스타일링****************/
const Container = styled.div`
    padding: 40px 20px;
    box-sizing: border-box;
    margin: 0 auto;
    max-width: 800px;
    display: flex;
    flex-direction: column;
`;
const BackBtn = styled(Link)`
    padding: 16px;
    margin-bottom: 20px;
    border-radius: 10px;
    background-color: #eef2ff;
    color: #4f46e5;
    text-decoration: none;
    font-weight: bold;

    &:hover {
        background-color: #e0e7ff;
    }
`;
const Card = styled.div`
    border-radius: 20px;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
    display: flex;
    flex-direction: column;
`;
const Img=styled.img`
    border-radius: 20px 20px 0 0;
`;
const InfoBox = styled.div`
    padding: 30px;
    box-sizing: border-box;
`;
function Detail() {
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [rocket, setRocket] = useState<Rocket | null>(null);
    useEffect(() => {
        fetch(`https://api.spacexdata.com/v4/rockets/${id}`)
            .then((res) => res.json())
            .then((data: Rocket) => {
                setRocket(data);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }
    if (!rocket) {
        return <div>Not Found</div>;
    }
    return (
        <Container>
            <BackBtn to={"/"}>&larr; BACK TO LIST</BackBtn>

            <Card>
                {rocket.flickr_images.length > 0 && (
                    <Img src={rocket.flickr_images[0]} alt={rocket.name} />
                )}
                <InfoBox>
                    <h2>{rocket.name}</h2>
                    <p>{rocket.description}</p>
                    <p>Cost per launch : ${rocket.cost_per_launch.toLocaleString()}</p>
                    <p>Country : {rocket.country}</p>
                </InfoBox>
            </Card>
        </Container>
    );
}

export default Detail;
