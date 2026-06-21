// =====================================
// LOOPING JAVASCRIPT
// Nama : ....................
// Kelas : ...................
// =====================================

// =====================================
// 1. Pola Bintang Naik
// =====================================
console.log("SOAL 1");
for(let i = 1; i <= 5; i++){
    console.log("*".repeat(i));
}

// =====================================
// 2. Pola Bintang Naik Turun
// =====================================
console.log("\nSOAL 2");
for(let i = 1; i <= 5; i++){
    console.log("*".repeat(i));
}
for(let i = 4; i >= 1; i--){
    console.log("*".repeat(i));
}

// =====================================
// 3. Huruf a-e sebanyak 5 kali
// =====================================
console.log("\nSOAL 3");
for(let i = 97; i <= 101; i++){
    let huruf = String.fromCharCode(i);
    console.log((huruf + " ").repeat(5));
}

// =====================================
// 4. Huruf e lalu Bintang Turun
// =====================================
console.log("\nSOAL 4");
console.log("e");
for(let i = 5; i >= 1; i--){
    console.log("*".repeat(i));
}

// =====================================
// 5. Bintang Naik
// =====================================
console.log("\nSOAL 5");
for(let i = 1; i <= 5; i++){
    console.log("*".repeat(i));
}

// =====================================
// 6. Bintang Naik
// =====================================
console.log("\nSOAL 6");
for(let i = 1; i <= 5; i++){
    console.log("*".repeat(i));
}

// =====================================
// 7. Huruf a 5x5
// =====================================
console.log("\nSOAL 7");
for(let i = 1; i <= 5; i++){
    console.log("a a a a a");
}

// =====================================
// 8. Angka 1-5 sebanyak 5 baris
// =====================================
console.log("\nSOAL 8");
for(let i = 1; i <= 5; i++){
    console.log("1 2 3 4 5");
}

// =====================================
// 9. 1 + 3 + 5 = 9
// =====================================
console.log("\nSOAL 9");
let jumlah9 = 0;
let teks9 = "";

for(let i = 1; i <= 5; i += 2){
    jumlah9 += i;
    teks9 += i;

    if(i < 5){
        teks9 += " + ";
    }
}
console.log(teks9 + " = " + jumlah9);

// =====================================
// 10. 2 + 4 + 6 + 8 + 10 = 30
// =====================================
console.log("\nSOAL 10");
let jumlah10 = 0;
let teks10 = "";

for(let i = 2; i <= 10; i += 2){
    jumlah10 += i;
    teks10 += i;

    if(i < 10){
        teks10 += " + ";
    }
}
console.log(teks10 + " = " + jumlah10);

// =====================================
// 11. 1 + 2 + 3 + 4 + 5 = 15
// =====================================
console.log("\nSOAL 11");
let jumlah11 = 0;
let teks11 = "";

for(let i = 1; i <= 5; i++){
    jumlah11 += i;
    teks11 += i;

    if(i < 5){
        teks11 += " + ";
    }
}
console.log(teks11 + " = " + jumlah11);

// =====================================
// 12. Cetak 1 sampai 5 dan jumlah
// =====================================
console.log("\nSOAL 12");
let jumlah12 = 0;

for(let i = 1; i <= 5; i++){
    console.log(i);
    jumlah12 += i;
}
console.log("Jumlah = " + jumlah12);

// =====================================
// 13. Pola Bintang
// =====================================
console.log("\nSOAL 13");
for(let i = 1; i <= 7; i++){
    console.log("*".repeat(i));
}
for(let i = 6; i >= 1; i--){
    console.log("*".repeat(i));
}

// =====================================
// 14. Cetak angka 1-10
// =====================================
console.log("\nSOAL 14");
for(let i = 1; i <= 10; i++){
    console.log(i);
}

// =====================================
// 15. Cetak angka genap 2-20
// =====================================
console.log("\nSOAL 15");
for(let i = 2; i <= 20; i += 2){
    console.log(i);
}

// =====================================
// 16. Cetak angka ganjil 1-19
// =====================================
console.log("\nSOAL 16");
for(let i = 1; i < 20; i += 2){
    console.log(i);
}

// =====================================
// 17. Segitiga Bintang
// =====================================
console.log("\nSOAL 17");
for(let i = 1; i <= 5; i++){
    console.log("*".repeat(i));
}

// =====================================
// 18. Segitiga Terbalik
// =====================================
console.log("\nSOAL 18");
for(let i = 5; i >= 1; i--){
    console.log("*".repeat(i));
}

// =====================================
// 19. Tabel Perkalian (Input)
// =====================================
console.log("\nSOAL 19");

let angka = 5;

for(let i = 1; i <= 10; i++){
    console.log(`${angka} x ${i} = ${angka * i}`);
}

// =====================================
// 20. Jumlah dan Rata-rata Nilai
// =====================================
console.log("\nSOAL 20");

let nilai = [80, 75, 90, 85, 70];
let total = 0;

for(let i = 0; i < nilai.length; i++){
    total += nilai[i];
}

let rataRata = total / nilai.length;

console.log("Jumlah = " + total);
console.log("Rata-rata = " + rataRata);