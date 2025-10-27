/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './resources/**/*.blade.php',
        './resources/**/*.js',
        './resources/**/*.vue',
        './src/**/*.php',
    ],
    theme: {
        extend: {
            colors: {
                'idea-zaituni': '#4D644D', // الزيتوني الداكن
                'idea-beige': '#B49A67',   // البيج الذهبي
                'primary': {
                    '50': '#f7f8f7',
                    '100': '#eef1ee',
                    '200': '#d6dad6',
                    '300': '#b4bab4',
                    '400': '#8f968f',
                    '500': '#6f786f',
                    '600': '#4D644D', // الزيتوني الداكن كلون أساسي
                    '700': '#384b38',
                    '800': '#2c3b2c',
                    '900': '#242f24',
                    '950': '#121712',
                },
                'secondary': {
                    '50': '#fcfaf7',
                    '100': '#f8f4ed',
                    '200': '#eee5d3',
                    '300': '#e2d3b4',
                    '400': '#d0bc8f',
                    '500': '#B49A67', // البيج الذهبي كلون ثانوي
                    '600': '#a38a5e',
                    '700': '#8a744f',
                    '800': '#746243',
                    '900': '#615137',
                    '950': '#342a1d',
                },
            },
        },
    },
    plugins: [
        require('@tailwindcss/forms'),
        require('@tailwindcss/typography'),
    ],
}
