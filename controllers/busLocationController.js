export const getAllBusLocations = async(req, res) => {
    try {
        console.log("Fetching all bus locations");
        const {busId, latitiude, longitude} = req.body
        console.log(req.body);
    } catch (error) {
        console.log(error);
    }
}