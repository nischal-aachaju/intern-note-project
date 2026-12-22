import { useEffect, useState } from 'react'
import notification from '../../assets/notification.png'
import Button from './Button'
function CreateNote({ note, onClose, onSave }) {
    const [title, setTitle] = useState(note?.title ?? '')
    const [body, setBody] = useState(note?.body ?? '')
    const [isRemindMe, setIsRemindMe] = useState(note?.isRemindMe ?? false)

    useEffect(() => {
        setTitle(note?.title ?? '')
        setBody(note?.body ?? '')
        setIsRemindMe(note?.isRemindMe ?? false)
    }, [note])
    const handleClose = () => {
        setTitle('')
        setBody('');
        setIsRemindMe(false);
        onClose()
    }
    const handleSave = (e) => {
        e.preventDefault();
        if (!title.trim() && !body.trim()) return
        onSave({ title, body, isRemindMe })
        setTitle('')
        setBody('')
        setIsRemindMe(false)
        onClose()
    }

    return (
        <div className="w-full max-w-xl mx-auto mt-6 px-3">
            <div className="bg-white rounded-lg border border-gray-300 shadow-[0_1px_2px_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)]">
                <form onSubmit={(e) => { handleSave(e) }}>
                    <input
                        type="text"
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 pt-4 pb-1 bg-transparent border-none outline-none text-lg font-medium text-gray-800 placeholder:text-gray-500"
                    />

                    <textarea
                        placeholder="Take a note..."
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        rows={2}
                        className="w-full px-4 py-2 bg-transparent border-none outline-none resize-none text-sm sm:text-base text-gray-800 placeholder:text-gray-500"
                    />


                    <div className="flex items-center justify-between px-2 pb-2">

                        <Button type="button" onClick={() => setIsRemindMe((current) => !current)} className={`${isRemindMe ? "bg-gray-300 " : ""} hover:bg-gray-300 `} variant="ghost" size="icon" title="Remind me">
                            <img className="h-5 w-5" src={notification} alt="" />
                        </Button>

                        <div>
                            <Button type="button" variant="ghost" onClick={(e) => { handleClose() }}>
                                Close
                            </Button>
                            <Button type="submit" variant="ghost" >
                                Save
                            </Button>

                        </div>
                    </div>

                </form>
            </div>
        </div>
    )
}

export default CreateNote
