import Note from "../models/Note.js"

export async function getAllNotes(req, res) {
    try {
        const notes = await Note.find({}).sort({ createdAt: -1 });
        res.status(200).json(notes);
    } catch (error) {
        console.error("Error in getAllNotes Controller", error);

        res.status(500).json({ message: "Internal server error" });
    }
};

export async function getNotesById(req, res) {
    try {
        const notes = await Note.findById(req.params.id);
        if (!notes) return res.status(404).json({ message: "Note not Found!" })
        res.status(200).json(notes);
    } catch (error) {
        console.error("Error in getNotesById Controller", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export async function CreateNotes(req, res) {
    try {
        const { title, content } = req.body
        const note = new Note({ title, content });
        const savedNotes = await note.save();
        res.status(201).json(savedNotes);
    } catch (error) {
        console.error("Error in CreateNote controller", error);
        res.status(500).json({ message: "Internal Server error" });
    }
};

export async function updateNotes(req, res) {
    try {
        const { title, content } = req.body
        const updateNotes = await Note.findByIdAndUpdate(req.params.id, { title, content }, { new: true, });
        if (!updateNotes) return res.status(404).json({ message: "Note not Found" })
        res.status(200).json({ message: "Note Updated successfully!" })
    } catch (error) {
        console.error("Error in Updated controller", error)
        res.status(500).json({ message: "Internal server error" })
    }
};

export const deleteNotes = async (req, res) => {
    try {
        const { id } = req.params;
        await Note.findByIdAndDelete(id);
        res.status(200).json({ message: "Note deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting note", error });
    }
};

