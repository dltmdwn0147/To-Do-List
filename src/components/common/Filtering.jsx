import { AiOutlineNumber } from "react-icons/ai";

const Filtering = ({data}) => {
    return(
        <div>
            {data.map((item) => (
                <div key={item.filter_id} className="flex justify-center items-center gap-2">
                    <AiOutlineNumber />{item.filter_name}
                </div>
            ))}
        </div>
    )
}

export default Filtering;