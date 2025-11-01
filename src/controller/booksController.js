import { nanoid } from "nanoid";
import books from "../data/Books.js";

const uploadBook = (req, res) => {
  try {
    const {
      name,
      year,
      author,
      summary,
      publisher,
      pageCount,
      readPage,
      reading,
    } = req.body;

    if (!name) {
      return res.status(400).json({
        status: "fail",
        message: "Gagal menambahkan buku. Mohon isi nama buku",
      });
    }

    if (readPage > pageCount) {
      return res.status(400).json({
        status: "fail",
        message:
          "Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount",
      });
    }

    const id = nanoid(16);
    const finished = readPage === pageCount;
    const insertedAt = new Date().toISOString();
    const updatedAt = insertedAt;

    const newBook = {
      id,
      name,
      year,
      author,
      summary,
      publisher,
      pageCount,
      readPage,
      finished,
      reading,
      insertedAt,
      updatedAt,
    };

    books.push(newBook);

    return res.status(201).json({
      status: "success",
      message: "Buku berhasil ditambahkan",
      data: {
        bookId: id,
      },
    });
  } catch (error) {
    console.log("Error create book controller", error);
    return res.status(500).json({
      status: "fail",
      massage: "Terjadi kesalahan controller",
    });
  }
};

const getAll = (req, res) => {
  try {
    const bookFilter = books.map((book) => ({
      id: book.id,
      name: book.name,
      publisher: book.publisher,
    }));
    return res.status(200).json({
      status: "success",
      data: { books: bookFilter },
    });
  } catch (error) {
    console.log("Error getAll book controller", error);
    return res.status(500).json({
      status: "fail",
      massage: "Terjadi kesalahan controller",
    });
  }
};

const getById = (req, res) => {
  try {
    const { id } = req.params;
    const book = books.find((b) => b.id === id);

    if (!book) {
      return res.status(404).json({
        status: "fail",
        message: "Buku tidak ditemukan",
      });
    }

    return res.status(200).json({
      status: "success",
      data: { book: book },
    });
  } catch (error) {
    console.log("Error getById book controller", error);
    return res.status(500).json({
      status: "fail",
      massage: "Terjadi kesalahan controller",
    });
  }
};

const updateBook = (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      year,
      author,
      summary,
      publisher,
      pageCount,
      readPage,
      reading,
    } = req.body;

    if (!name) {
      return res.status(400).json({
        status: "fail",
        message: "Gagal memperbarui buku. Mohon isi nama buku",
      });
    }

    if (readPage > pageCount) {
      return res.status(400).json({
        status: "fail",
        message:
          "Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount",
      });
    }

    const bookIndex = books.findIndex((b) => b.id === id);

    if (bookIndex === -1) {
      return res.status(404).json({
        status: "fail",
        message: "Gagal memperbarui buku. Id tidak ditemukan",
      });
    }
    const updatedAt = new Date().toISOString();
    const finished = readPage === pageCount;

    books[bookIndex] = {
      ...books[bookIndex],
      name,
      year,
      author,
      summary,
      publisher,
      pageCount,
      readPage,
      finished,
      reading,
      updatedAt,
    };

    return res.status(200).json({
      status: "success",
      message: "Buku berhasil diperbarui",
    });
  } catch (error) {
    console.log("Error update book controller", error);
    return res.status(500).json({
      status: "fail",
      massage: "Terjadi kesalahan controller",
    });
  }
};

const deleteBook = (req, res) => {
  try {
    const { id } = req.params;
    const indexBook = books.findIndex((b) => b.id === id);

    if (indexBook === -1) {
      return res.status(404).json({
        status: "fail",
        message: "Buku gagal dihapus. Id tidak ditemukan",
      });
    }
    books.splice(indexBook, 1);
    return res.status(200).json({
      status: "success",
      message: "Buku berhasil dihapus",
    });
  } catch (error) {
    console.log("Error delete book controller", error);
    return res.status(500).json({
      status: "fail",
      massage: "Terjadi kesalahan controller",
    });
  }
};

export { uploadBook, getAll, getById, updateBook, deleteBook };
