import { AiOutlineNumber } from "react-icons/ai";

const Filtering = () => {
    const filter = [
        {
            filter_id: 1,
            filter_name: "대학교"
        },
        {
            filter_id: 2,
            filter_name: "연구실"
        }
    ]

    return(
        <>
            {filter.map((item) => (
                <div key={item.filter_id} className="flex justify-center items-center gap-2">
                    <AiOutlineNumber />{item.filter_name}
                </div>
            ))}
        </>
    )
}

export default Filtering;