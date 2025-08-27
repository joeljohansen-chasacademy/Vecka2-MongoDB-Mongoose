const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
			unique: true,
		},
		author: {
			type: String,
			required: true,
		},
		year: {
			type: Number,
			min: [1450, "Year cannot be before the invention of boktryckarpressen"],
			max: [new Date().getFullYear(), "Year cannot be in the future"],
		},
		createdAt: {
			type: Date,
			default: Date.now,
		},
		genre: {
			type: String,
			enum: [
				"Fantasy",
				"Romance",
				"Sci-fi",
				"Fiction",
				"Non-fiction",
				"Childrens book",
			],
		},
		pages: {
			type: Number,
			min: [1, "A book must have atleast 1 page"],
		},
		isbn: {
			type: String,
			required: true,
			unique: true,
		},
	},
	{
		timestamps: true,
		versionKey: false,
	}
);

const Book = mongoose.model("Book", bookSchema, "books");

module.exports = Book;
