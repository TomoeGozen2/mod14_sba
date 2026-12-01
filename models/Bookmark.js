import mongoose from 'mongoose'

const bookmarkSchema = new mongoose.Schema(
    {
        title: {type: String, 
            required: true,
            trim: true
        },
        url: {type: String, 
            required: true,
            trim: true
        },
        description: {
            type: String, 
            trim: true
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User', 
            required: true
        },
        
    }
)

const Bookmark = mongoose.model('Bookmark', bookmarkSchema)
export default Bookmark