const notFound = (req, res, next) => {
    res.status(404).json({ message: "Error - Page Not Found" });
}

export default notFound;