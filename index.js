const express = require("express");
const mongoose = require("mongoose");
const Book = require("./Book");

require("dotenv").config();

const app = express();
app.use(express.json());

mongoose
	.connect(process.env.MONGODB_URI, {
		dbName: "bookstoreDatabase",
	})
	.then(() => {
		console.log("Connected to MongoDB");
	})
	.catch((err) => {
		console.log("Error connecting to the database:", err);
	});

//GET all books
app.get("/books", async (req, res) => {
	try {
		const { genre, year, author, sort, limit } = req.query;

		//db.composers.find({born:{$gt:1500}})

		let filter = {};

		if (genre) {
			filter.genre = new RegExp(genre, "i");
		}

		if (author) {
			filter.author = new RegExp(author, "i");
		}

		if (year) {
			filter.year = parseInt(year);
		}

		//Jag hade glömt att ta bort await här!
		//Det stod förut alltså: let query = await Book.find(filter);
		//Därför kunde jag inte fortsätta jobba med query senare.
		let query = Book.find(filter);

		if (sort) {
			if (sort === "year-asc") {
				query = query.sort({ year: 1 });
			} else if (sort === "year-desc") {
				query = query.sort({ year: -1 });
			}
		}

		if (limit) {
			const limitNumber = parseInt(limit);
			query = query.limit(limitNumber);
		}

		query = query.select("title author year");

		//Istället vill vi göra vår await här :)
		const books = await query;
		return res.json(books);
	} catch (error) {
		return res.status(500).json({ error: error.message });
	}
});

app.get("/books/:id", async (req, res) => {
	//Hämta books med id

	if (!mongoose.isValidObjectId(req.params.id)) {
		return res.status(400).json({ error: "ID must be valid ObjectID" });
	}

	try {
		const book = await Book.findById(req.params.id);
		if (!book) {
			return res.status(404).json({ error: "Book not found" });
		}
		return res.json(book);
	} catch (error) {
		return res.status(500).json({ error: error.message });
	}
});

app.post("/books", async (req, res) => {
	try {
		const book = new Book(req.body);
		await book.save();
		return res.status(201).json(book);
	} catch (error) {
		return res.status(400).json({ error: error.message });
	}
});

app.put("/books/:id", async (req, res) => {
	//Uppdatera en specifik bok
	try {
		const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
			runValidators: true,
		});
		if (!book) {
			return res.status(404).json({ error: "Book not found" });
		}
		return res.json(book);
	} catch (error) {
		return res.status(400).json({ error: error.message });
	}
});

app.delete("/books/:id", async (req, res) => {
	//Ta bort en bok baserat på ID
	try {
		const book = await Book.findByIdAndDelete(req.params.id);
		if (!book) {
			return res.status(404).json({ error: "Book not found" });
		}
		return res.status(200).json(`Book was succesfully deleted. ${book}`);
	} catch (error) {
		return res.status(400).json({ error: error.message });
	}
});

const PORT = 3000;
app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
});
