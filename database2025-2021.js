// database.js - Concorrência Vestibular UEPG

const database = [
    { // ANO DE 2025
        ano: 2025,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 315,
        vagas: 33,
        candidatosPorVaga: 9.545,
        notaMinima: 3646,
        salarioMedio: 6000.00
    },
    {
        ano: 2025,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 179,         
        vagas: 33,        
        candidatosPorVaga: 5.424,
        notaMinima: 3554,
        salarioMedio: 3100.00
    },
    {
        ano: 2025,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 375,      
        vagas: 24,               
        candidatosPorVaga: 15.625,
        notaMinima: 4706,
        salarioMedio: 8000.00
    },
    {
        ano: 2025,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 5,         
        vagas: 22,             
        candidatosPorVaga: 0.227, 
        notaMinima: 1987,
        salarioMedio: 3400.00
    },
    {
        ano: 2025,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 130,        
        vagas: 27,            
        candidatosPorVaga: 4.815, 
        notaMinima: 3380,
        salarioMedio: 5600.00
    },
    {
        ano: 2025,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 127,    
        vagas: 27,           
        candidatosPorVaga: 4.704,
        notaMinima: 3430,
        salarioMedio: 4700.00
    },
    { // ANO DE 2024
        ano: 2024,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 270,
        vagas: 33,
        candidatosPorVaga: 8.182,
        notaMinima: 4266,
        salarioMedio: 4230.00
    },
    {
        ano: 2024,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 162,
        vagas: 33,
        candidatosPorVaga: 4.909,
        notaMinima: 3278,
        salarioMedio: 2200.00
    },
    {
        ano: 2024,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 374,
        vagas: 24,
        candidatosPorVaga: 15.583,
        notaMinima: 4692,
        salarioMedio: 6000.00
    },
    {
        ano: 2024,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 15,
        vagas: 22,
        candidatosPorVaga: 0.682,
        notaMinima: 2434,
        salarioMedio: 2700.00
    },
    {
        ano: 2024,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 105,
        vagas: 27,
        candidatosPorVaga: 3.889,
        notaMinima: 3033,
        salarioMedio: 3200.00
    },
    {
        ano: 2024,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 166,
        vagas: 27,
        candidatosPorVaga: 6.148,
        notaMinima: 3414,
        salarioMedio: 4750.00
    },
    { // ANO DE 2023
        ano: 2023,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 269,
        vagas: 45,
        candidatosPorVaga: 5.98,
        notaMinima: 710.0,
        salarioMedio: 5800.00
    },
    {
        ano: 2023,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 130,
        vagas: 37,
        candidatosPorVaga: 3.51,
        notaMinima: 550.0,
        salarioMedio: 2900.00
    },
    {
        ano: 2023,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 346,
        vagas: 30,
        candidatosPorVaga: 11.53,
        notaMinima: 824.0,
        salarioMedio: 7500.00
    },
    {
        ano: 2023,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 16,
        vagas: 30,
        candidatosPorVaga: 0.53,
        notaMinima: 450.0,
        salarioMedio: 3200.00
    },
    {
        ano: 2023,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 104,
        vagas: 34,
        candidatosPorVaga: 3.06,
        notaMinima: 500.0,
        salarioMedio: 5200.00
    },
    {
        ano: 2023,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 160,
        vagas: 30,
        candidatosPorVaga: 5.33,
        notaMinima: 650.0,
        salarioMedio: 4500.00
    },
    {// ANO DE 2022
        ano: 2022,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 312,
        vagas: 45,
        candidatosPorVaga: 6.933,
        notaMinima: 700.0,
        salarioMedio: 5500.00
    },
    {
        ano: 2022,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 151,
        vagas: 37,
        candidatosPorVaga: 4.081,
        notaMinima: 540.0,
        salarioMedio: 2800.00
    },
    {
        ano: 2022,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 411,
        vagas: 30,
        candidatosPorVaga: 13.700,
        notaMinima: 810.0,
        salarioMedio: 7000.00
    },
    {
        ano: 2022,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 23,
        vagas: 30,
        candidatosPorVaga: 0.767,
        notaMinima: 450.0,
        salarioMedio: 3000.00
    },
    {
        ano: 2022,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 113,
        vagas: 34,
        candidatosPorVaga: 3.324,
        notaMinima: 490.0,
        salarioMedio: 5000.00
    },
    {
        ano: 2022,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 193,
        vagas: 30,
        candidatosPorVaga: 6.433,
        notaMinima: 640.0,
        salarioMedio: 4200.00
    },
    { // ANO DE 2021
        ano: 2021,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 425,
        vagas: 23,
        candidatosPorVaga: 18.478,
        notaMinima: 690.0,
        salarioMedio: 5200.00
    },
    {
        ano: 2021,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 104,
        vagas: 19,
        candidatosPorVaga: 5.474,
        notaMinima: 530.0,
        salarioMedio: 2600.00
    },
    {
        ano: 2021,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 273,
        vagas: 15,
        candidatosPorVaga: 18.200,
        notaMinima: 790.0,
        salarioMedio: 6500.00
    },
    {
        ano: 2021,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 14,
        vagas: 15,
        candidatosPorVaga: 0.933,
        notaMinima: 450.0,
        salarioMedio: 2800.00
    },
    {
        ano: 2021,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 117,
        vagas: 17,
        candidatosPorVaga: 6.882,
        notaMinima: 480.0,
        salarioMedio: 4800.00
    },
    {
        ano: 2021,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 268,
        vagas: 15,
        candidatosPorVaga: 17.867,
        notaMinima: 630.0,
        salarioMedio: 4000.00
  }
]