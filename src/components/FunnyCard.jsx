import './FunnyCard.css';

function FunnyCard({ city }) {

    const weatherConditions = {
        'Thunderstorm': "Whose taking photos outside? Oh, it's just a ",
        'Drizzle': "Not rain, not snow, just a little bit of ",
        'Rain': "Look, outside. Yes, it's f***ing ",
        'Snow': "Grab your snowboard cause it's ",
        'Clear': "Nothing funny, the sky is ",
        'Clouds': "If you're wondering where's the sun, well it's behind the ",
        'Mist': "UHHHHH spooky this ",
        'Smoke': "Is someone making a barbacue? Cause there's ",
        'Haze': "If you're wondering what's this called, well it's ",
        'Dust': "Someone didn't clean outside. There's a lot of ",
        'Fog': "Can't see sh*t with this ",
        'Sand': "Are you in the desert? Look out for the ",
        'Ash': "If you're going outside, don't breath, the sky is full of ",
        'Squall': "I don't even know what is this: ",
        'Tornado': "If you want to fly go ahead and get out with this "
    };

    const phrase = city ? weatherConditions[city.weather[0].main] : "";

    if (!city) return null;
        return (
            <>
                <div className="card-funny">
                    <img
                    src={`https://openweathermap.org/img/wn/${city.weather[0].icon}@2x.png`}
                    />
                    <h2 className='funny-sentense'>{phrase}<span className="weather-main">{city.weather[0].main}</span>!</h2>
                </div>
            </>
    );

}

export default FunnyCard;