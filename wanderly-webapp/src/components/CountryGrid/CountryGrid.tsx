import { useState } from "react";
import { CountryCard } from "../CountryCard/CountryCard";
import { Button } from "../ui/button";
import { CountryListItem } from "../CountryListItem/CountryListItem";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"


const CountryGrid = ({countries}: {countries: Array<string>}) => {

    const [toggleView, setToggleView] = useState(true);
    const [sortedCountries, setSortedCountries] = useState(countries);

    const handleFilter = (value: string) => {
        //TODO: Replace with backend API call
        if (value === "asc") {
            setSortedCountries([...countries].sort());
        } else {
            setSortedCountries([...countries].sort().reverse());
        }
    };

    return (
        <div>
            {/* Sort and Filter */}
            <div className="flex flex-row">
                <Select onValueChange={handleFilter}> 
                    <SelectTrigger className="w-[140px] m-2">
                        <SelectValue placeholder="Sort By"></SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel> Alphabetic </SelectLabel>
                            <SelectItem value="asc">Ascending</SelectItem>
                            <SelectItem value="desc">Descending</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
                <Button className="m-2"onClick={() => setToggleView(!toggleView)}>Toggle View</Button>
            </div>
            {/* Grid */}
            {toggleView ?  (<div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {sortedCountries.map(element => (
                    <CountryCard countryName={element} />
                ))}
            </div>): (
                <div>
                    {sortedCountries.map(element => (
                        <CountryListItem countryName={element} />
                    ))}    
                </div>)
        }
        </div>
    );
};

export {CountryGrid};