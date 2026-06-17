// database.js - Concorrência Vestibular UEPG

const database= [
    { // ANO DE 2020
        ano: 2020,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 455,
        vagas: 45,
        candidatosPorVaga: 10.111,
        notaMinima: 680.0,
        salarioMedio: 5000.00
    },
    {
        ano: 2020,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 135,
        vagas: 37,
        candidatosPorVaga: 3.649,
        notaMinima: 520.0,
        salarioMedio: 2500.00
    },
    {
        ano: 2020,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 224,
        vagas: 30,
        candidatosPorVaga: 7.467,
        notaMinima: 780.0,
        salarioMedio: 6000.00
    },
    {
        ano: 2020,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 22,
        vagas: 30,
        candidatosPorVaga: 0.733,
        notaMinima: 450.0,
        salarioMedio: 2600.00
    },
    {
        ano: 2020,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 112,
        vagas: 34,
        candidatosPorVaga: 3.294,
        notaMinima: 470.0,
        salarioMedio: 4500.00
    },
    {
        ano: 2020,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 219,
        vagas: 30,
        candidatosPorVaga: 7.300,
        notaMinima: 620.0,
        salarioMedio: 3800.00
    },
    { // ANO DE 2019
        ano: 2019,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 648,
        vagas: 23,
        candidatosPorVaga: 28.174,
        notaMinima: 710.0,
        salarioMedio: 4800.00
    },
    {
        ano: 2019,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 173,
        vagas: 19,
        candidatosPorVaga: 9.105,
        notaMinima: 510.0,
        salarioMedio: 2400.00
    },
    {
        ano: 2019,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 194,
        vagas: 15,
        candidatosPorVaga: 12.933,
        notaMinima: 770.0,
        salarioMedio: 5500.00
    },
    {
        ano: 2019,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 43,
        vagas: 15,
        candidatosPorVaga: 2.867,
        notaMinima: 450.0,
        salarioMedio: 2500.00
    },
    {
        ano: 2019,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 135,
        vagas: 17,
        candidatosPorVaga: 7.941,
        notaMinima: 460.0,
        salarioMedio: 4200.00
    },
    {
        ano: 2019,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 311,
        vagas: 15,
        candidatosPorVaga: 20.733,
        notaMinima: 610.0,
        salarioMedio: 3500.00
    },
    { // ANO DE 2018
        ano: 2018,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 441,
        vagas: 22,
        candidatosPorVaga: 20.045,
        notaMinima: 670.0,
        salarioMedio: 4600.00
    },
    {
        ano: 2018,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 158,
        vagas: 18,
        candidatosPorVaga: 8.778,
        notaMinima: 500.0,
        salarioMedio: 2300.00
    },
    {
        ano: 2018,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 170,
        vagas: 30,
        candidatosPorVaga: 5.667,
        notaMinima: 750.0,
        salarioMedio: 5000.00
    },
    {
        ano: 2018,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 33,
        vagas: 18,
        candidatosPorVaga: 1.833,
        notaMinima: 450.0,
        salarioMedio: 2400.00
    },
    {
        ano: 2018,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 125,
        vagas: 17,
        candidatosPorVaga: 7.353,
        notaMinima: 450.0,
        salarioMedio: 4000.00
    },
    {
        ano: 2018,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 223,
        vagas: 15,
        candidatosPorVaga: 14.867,
        notaMinima: 600.0,
        salarioMedio: 3400.00
    },
    { // ANO DE 2017 
        ano: 2017,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 810,
        vagas: 23,
        candidatosPorVaga: 35.217,
        notaMinima: 660.0,
        salarioMedio: 4400.00
    },
    {
        ano: 2017,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 164,
        vagas: 19,
        candidatosPorVaga: 8.632,
        notaMinima: 490.0,
        salarioMedio: 2200.00
    },
    {
        ano: 2017,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 199,
        vagas: 15,
        candidatosPorVaga: 13.267,
        notaMinima: 740.0,
        salarioMedio: 4800.00
    },
    {
        ano: 2017,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 46,
        vagas: 12,
        candidatosPorVaga: 3.833,
        notaMinima: 450.0,
        salarioMedio: 2300.00
    },
    {
        ano: 2017,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 166,
        vagas: 17,
        candidatosPorVaga: 9.765,
        notaMinima: 440.0,
        salarioMedio: 3800.00
    },
    {
        ano: 2017,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 341,
        vagas: 15,
        candidatosPorVaga: 22.733,
        notaMinima: 590.0,
        salarioMedio: 3200.00
    },
    { // ANO DE 2016
        ano: 2016,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 753,
        vagas: 23,
        candidatosPorVaga: 32.739,
        notaMinima: 650.0,
        salarioMedio: 4200.00
    },
    {
        ano: 2016,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 203,
        vagas: 19,
        candidatosPorVaga: 10.684,
        notaMinima: 480.0,
        salarioMedio: 2100.00
    },
    {
        ano: 2016,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 204,
        vagas: 16,
        candidatosPorVaga: 12.750,
        notaMinima: 730.0,
        salarioMedio: 4500.00
    },
    {
        ano: 2016,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 53,
        vagas: 16,
        candidatosPorVaga: 3.313,
        notaMinima: 450.0,
        salarioMedio: 2200.00
    },
    {
        ano: 2016,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 192,
        vagas: 18,
        candidatosPorVaga: 10.667,
        notaMinima: 430.0,
        salarioMedio: 3600.00
    },
    {
        ano: 2016,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 255,
        vagas: 16,
        candidatosPorVaga: 15.938,
        notaMinima: 580.0,
        salarioMedio: 3000.00
  }
];
