import AppLayout from '@/layouts/app-layout';
import { usePage, Head } from '@inertiajs/react';

type Student = {
    id: number;
    name: string;
    email?: string;
    phone?: string;
};
type Props = {
    students: Student[];
};

export default function Index() {
    const students2 = [
        { id: 1, name: "Rahim", age: 18, grade: "A" },
        { id: 2, name: "Karim", age: 19, grade: "B" },
        { id: 3, name: "Jahir", age: 17, grade: "A+" },
    ];
    const { students } = usePage<Props>().props;

    return (
        <AppLayout>
        <Head title="Students"></Head>
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Student List</h1>
            <table className="w-full border border-gray-300">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="border p-2">ID</th>
                        <th className="border p-2">Name</th>
                        <th className="border p-2">Email</th>
                        <th className="border p-2">Phone</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>
                            <td className="border p-2">{student.id}</td>
                            <td className="border p-2">{student.name}</td>
                            <td className="border p-2">{student.email}</td>
                            <td className="border p-2">{student.phone}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </AppLayout>
    );
}
