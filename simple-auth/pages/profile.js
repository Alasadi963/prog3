import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function ProfilePage() {
    const router = useRouter();
    const { id } = router.query;
    const [user, setUser] = useState(null);

    useEffect(() => {
        if (!id) return;

        fetch(`/api/profile?id=${id}`)
            .then(res => {
                if (!res.ok) throw new Error("No user");
                return res.json();
            })
            .then(setUser)
            .catch(() => router.push("/login"));
    }, [id]);

    if (!user) return <p>Loading...</p>;

    return (
        <div style={{ padding: 40 }}>
            <h1>Profile</h1>
            <pre>{JSON.stringify(user, null, 2)}</pre>
            <button onClick={() => router.push("/login")}>Logout</button>
        </div>
    );
}
