import { users } from "./users";

export default function handler(req, res) {
    const { id } = req.query;

    const user = users.find(u => u.id.toString() === id);

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    return res.status(200).json(user);
}
