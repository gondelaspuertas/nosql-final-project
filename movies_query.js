//Ejericio 1
db.movies.find()

//Ejericio 2
db.movies.countDocuments()

//Ejericio 3
db.movies.insertOne({
  title: "El misterio",
  year: 2024,
  cast: ["Gonzalo de Laspuertas", "Pedro López"],
  genres: ["Comedy", "Mystery"]
})

//Ejericio 4
db.movies.deleteOne({ _id: ObjectId("6b056ae5cd5710c85925dfa9") })

//Ejericio 5
db.movies.countDocuments({ cast: "and" })


//Ejercicio 6
db.movies.updateMany({ cast: "and" }, { $pull: { cast: "and" } })

//Ejercicio 7
db.movies.countDocuments({ cast: [] })

//Ejercicio 8
db.movies.updateMany(
    { cast: [] }, 
    { $set: { cast: ["Undefined"] }
    })

//Ejercicio 9
db.movies.countDocuments({ genres: [] })

//Ejercicio 10
db.movies.updateMany(
    { genres: [] },
    { $set: { genres: ["Undefined"] } }
)

//Ejercicio 11
db.movies.find({}, { _id: 0, year: 1 }).sort({ year: -1 }).limit(1)

//Ejercicio 12
db.movies.aggregate([
    { $match: { year: { $gte: 1999 } } },
    { $group: { _id: null, total: { $sum: 1 } } }
])

//Ejercicio 13
db.movies.aggregate([
    { $match: { year: { $gte: 1960, $lte: 1969 } } },
    { $group: { _id: null, total: { $sum: 1 } } }
])

//Ejercicio 14
db.movies.aggregate([
    { $group: { _id: "$year", pelis: { $sum: 1 } } },
    { $group: { _id: "$pelis", years: { $push: "$_id" } } },
    { $sort: { _id: -1 } },
    { $limit: 1 },
    { $project: { _id: 0, pelis: "$_id", years: 1 } }
])

//Ejercicio 15
db.movies.aggregate([
    { $group: { _id: "$year", pelis: { $sum: 1 } } },
    { $group: { _id: "$pelis", years: { $push: "$_id" } } },
    { $sort: { _id: 1 } },
    { $limit: 1 },
    { $project: { _id: 0, pelis: "$_id", years: 1 } }
])

//Ejercicio 16
db.movies.aggregate([
    { $unwind: "$cast" },
    { $project: { _id: 0 } },
    { $out: "actors" }
])

db.actors.countDocuments()

//Ejercicio 17
db.actors.aggregate([
    { $match: { cast: { $ne: "Undefined" } } },
    { $group: { _id: "$cast", cuenta: { $sum: 1 } } },
    { $sort: { cuenta: -1 } },
    { $limit: 5 }
])

//Ejercicio 18
db.actors.aggregate([
    { $group: { _id: { title: "$title", year: "$year" }, cuenta: { $sum: 1 } } },
    { $sort: { cuenta: -1 } },
    { $limit: 5 }
])

//Ejercicio 19
db.actors.aggregate([
    { $match: { cast: { $ne: "Undefined" } } },
    { $group: { _id: "$cast", comienza: { $min: "$year" }, termina: { $max: "$year" } } },
    { $project: { comienza: 1, termina: 1, anos: { $subtract: ["$termina", "$comienza"] } } },
    { $sort: { anos: -1, _id: 1 } },
    { $limit: 5 }
])

//Ejercicio 20
db.actors.aggregate([
    { $unwind: "$genres" },
    { $project: { _id: 0 } },
    { $out: "genres" }
])

db.genres.countDocuments()

//Ejercicio 21
db.genres.aggregate([
    { $match: { genres: { $ne: "Undefined" } } },
    { $group: { _id: { year: "$year", genre: "$genres" }, titulos: { $addToSet: "$title" } } },
    { $project: { pelis: { $size: "$titulos" } } },
    { $sort: { pelis: -1 } },
    { $limit: 5 }
])

//Ejercicio 22
db.genres.aggregate([
    { $match: { cast: { $ne: "Undefined" }, genres: { $ne: "Undefined" } } },
    { $group: { _id: "$cast", generos: { $addToSet: "$genres" } } },
    { $project: { numgeneros: { $size: "$generos" }, generos: 1 } },
    { $sort: { numgeneros: -1, _id: 1 } },
    { $limit: 5 }
])

//Ejercicio 23
db.genres.aggregate([
    { $match: { genres: { $ne: "Undefined" } } },
    { $group: { _id: { title: "$title", year: "$year" }, generos: { $addToSet: "$genres" } } },
    { $project: { numgeneros: { $size: "$generos" }, generos: 1 } },
    { $sort: { numgeneros: -1, _id: 1 } },
    { $limit: 5 }
])

//Ejercicio 24: películas por década
db.movies.aggregate([
    { $project: { decada: { $subtract: ["$year", { $mod: ["$year", 10] }] } } },
    { $group: { _id: "$decada", pelis: { $sum: 1 } } },
    { $sort: { _id: 1 } }
])

//Ejercicio 25: media de actores por película en cada género
db.movies.aggregate([
    { $match: { cast: { $ne: "Undefined" } } },
    { $unwind: "$genres" },
    { $match: { genres: { $ne: "Undefined" } } },
    { $group: { _id: "$genres", mediaActores: { $avg: { $size: "$cast" } }, pelis: { $sum: 1 } } },
    { $match: { pelis: { $gte: 50 } } },
    { $project: { mediaActores: { $round: ["$mediaActores", 2] }, pelis: 1 } },
    { $sort: { mediaActores: -1 } },
    { $limit: 5 }
])

//Ejercicio 26: género más frecuente de cada década
db.movies.aggregate([
    { $unwind: "$genres" },
    { $match: { genres: { $ne: "Undefined" } } },
    { $group: {
        _id: { decada: { $subtract: ["$year", { $mod: ["$year", 10] }] }, genero: "$genres" },
        pelis: { $sum: 1 } } },
    { $sort: { pelis: -1 } },
    { $group: { _id: "$_id.decada", genero: { $first: "$_id.genero" }, pelis: { $first: "$pelis" } } },
    { $sort: { _id: 1 } }
])































