import { Divider } from "./divider/Divider";
import { Tag } from "./tag/Tag";
import { FeatureContainer } from "../features/FeatureContainer";

export function FeatureComposition(){
    return (
        <>
        <FeatureContainer title="JS FullStack">
            <Divider hrColor="red-500"/>
            
                <Tag text="React" bgCol="blue-500" txtColor="red-500"/>
                <Tag text="Nodejs" bgCol="cyan-500" txtColor="white"/>
                <Tag text="Database" bgCol="pink-500" txtColor="white"/>

            
            </FeatureContainer>
        </>
    )
}
