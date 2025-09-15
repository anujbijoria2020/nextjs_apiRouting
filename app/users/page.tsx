import axios from "axios";
export default async function Users(){

    const response  = await axios.get("http://localhost:3000/api/v1/user/details");
    const data:any = response.data;
    return(
        <div>
            {data.user}
           { console.log(data)}
        </div>
    )
}