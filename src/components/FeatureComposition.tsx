//import React from "react";
import { FeatureContainer } from "../features/FeatureContainer";
import { Tag } from "./tag/Tag";
import { Divider } from "./divider/Divider";
export function FeatureComposition(){
return(
    <FeatureContainer title="JS Fullstack">
        <p className="text-sm mb-4">I am enjoying learning Fullstack with tapaScript</p>
        <Divider hrColor="border-amber-700"/>
        
        <Tag text="React" bgCol="blue" txtCol="text-white"/>
        <Tag text="Nodejs" bgCol="cyan" txtCol="text-white"/>
        <Tag text= "Database" bgCol="pink" txtCol="text-white"/>
    </FeatureContainer>
)
}