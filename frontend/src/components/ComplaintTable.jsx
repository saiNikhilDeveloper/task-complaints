import { Link } from "react-router-dom";

const ComplaintTable = ({ complaints }) => {

    return (

        <div className="bg-white rounded-lg shadow p-6">

            <table className="table-auto w-full">

                <thead>

                    <tr className="bg-blue-700 text-white">

                        <th className="p-3">Employee</th>

                        <th className="p-3">Title</th>

                        <th className="p-3">Status</th>

                        <th className="p-3">Action</th>

                    </tr>

                </thead>

                <tbody>

                    {complaints?.map((item) => (

                        <tr key={item._id} className="border-b">

                            <td className="p-3">
                                {item.employee?.name}
                            </td>

                            <td className="p-3">
                                {item.title}
                            </td>

                            <td className="p-3">
                                {item.status}
                            </td>

                            <td className="p-3">

                                <Link
                                    to={`/reply/${item._id}`}
                                    className="bg-blue-700 text-white px-4 py-2 rounded"
                                >
                                    Reply
                                </Link>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

};

export default ComplaintTable;