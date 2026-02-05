function createVehicle(brand, type, fuelType, color, modelNumber, price)
 {
    return {
        brand: brand,
        type: type,
        fuelType: fuelType,
        color: color,
        modelNumber: modelNumber,
        price: price
    };
}

function displayVehicle(vehicle)
 {
    console.log("Brand:", vehicle.brand);
    console.log("type:", vehicle.type);
    console.log("Fuel Type:", vehicle.fuelType);
    console.log("Color:", vehicle.color);
    console.log("Model Number:", vehicle.modelNumber);
    console.log("Price:", vehicle.price);

}

let vehicle1 = createVehicle("BMW", "Four Wheeler", "Petrol", "Blue", "BMWX1", 4500000);
let vehicle2 = createVehicle("Tata", "Four Wheeler", "Diesel", "White", "NEXON2024", 1500000);
let vehicle3 = createVehicle("Mercedes", "Four Wheeler", "Petrol", "Grey", "BENZC200", 5200000);


displayVehicle(vehicle1);
displayVehicle(vehicle2);
displayVehicle(vehicle3);