import { users } from "./users";

export default function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Only POST allowed" });
    }

    const { username, password } = req.body;

    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
    }

    // returnera bara id
    return res.status(200).json({ id: user.id });
}
