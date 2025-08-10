import mongoose, { Schema } from 'mongoose';
const userSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    age: {
        type: Number,
        min: 0,
        max: 120
    }
}, {
    timestamps: true // Adiciona createdAt e updatedAt automaticamente
});
export const User = mongoose.model('User', userSchema);
//# sourceMappingURL=User.js.map