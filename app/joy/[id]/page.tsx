import Sayr from '../../Sayr'
export default async function Page({params}:any){const {id}=await params;return <Sayr place={Number(id)}/>}
