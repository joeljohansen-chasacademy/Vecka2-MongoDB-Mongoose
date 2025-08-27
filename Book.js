const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
		},
		author: String,
		year: {
			type: Number,
			min: 1450,
			max: 2025,
		},
		/* createdAt: {
			date: Date.now,
		}, */
		genre: String,
		pages: Number,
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
