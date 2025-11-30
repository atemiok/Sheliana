import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Ruler } from "lucide-react";

export default function SizeGuide() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="font-heading text-4xl font-bold mb-6 text-center">Size Guide</h1>
      <p className="text-lg text-muted-foreground text-center mb-12">
        Find your perfect fit. Use our size charts below to determine the best size for you.
      </p>

      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-primary" /> How to Measure
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-bold text-foreground mb-1">Bust</h4>
              <p className="text-sm">Measure around the fullest part of your chest, keeping the tape measure horizontal.</p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-1">Waist</h4>
              <p className="text-sm">Measure around the narrowest part of your waist (usually just above the belly button).</p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-1">Hips</h4>
              <p className="text-sm">Measure around the fullest part of your hips.</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="clothing" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="clothing">Clothing (Dresses/Tops)</TabsTrigger>
          <TabsTrigger value="shoes">Shoes</TabsTrigger>
        </TabsList>
        
        <TabsContent value="clothing">
          <Card>
            <CardContent className="pt-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Size</TableHead>
                    <TableHead>UK Size</TableHead>
                    <TableHead>Bust (cm)</TableHead>
                    <TableHead>Waist (cm)</TableHead>
                    <TableHead>Hips (cm)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">XS</TableCell>
                    <TableCell>6</TableCell>
                    <TableCell>78-82</TableCell>
                    <TableCell>60-64</TableCell>
                    <TableCell>86-90</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">S</TableCell>
                    <TableCell>8-10</TableCell>
                    <TableCell>82-86</TableCell>
                    <TableCell>64-68</TableCell>
                    <TableCell>90-94</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">M</TableCell>
                    <TableCell>12-14</TableCell>
                    <TableCell>86-91</TableCell>
                    <TableCell>68-73</TableCell>
                    <TableCell>94-99</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">L</TableCell>
                    <TableCell>16</TableCell>
                    <TableCell>92-96</TableCell>
                    <TableCell>74-78</TableCell>
                    <TableCell>100-104</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">XL</TableCell>
                    <TableCell>18</TableCell>
                    <TableCell>98-104</TableCell>
                    <TableCell>80-86</TableCell>
                    <TableCell>106-112</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="shoes">
          <Card>
            <CardContent className="pt-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>EU Size</TableHead>
                    <TableHead>UK Size</TableHead>
                    <TableHead>US Size (Women)</TableHead>
                    <TableHead>Foot Length (cm)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">36</TableCell>
                    <TableCell>3</TableCell>
                    <TableCell>5</TableCell>
                    <TableCell>22.5</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">37</TableCell>
                    <TableCell>4</TableCell>
                    <TableCell>6</TableCell>
                    <TableCell>23.5</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">38</TableCell>
                    <TableCell>5</TableCell>
                    <TableCell>7</TableCell>
                    <TableCell>24.0</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">39</TableCell>
                    <TableCell>6</TableCell>
                    <TableCell>8</TableCell>
                    <TableCell>25.0</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">40</TableCell>
                    <TableCell>7</TableCell>
                    <TableCell>9</TableCell>
                    <TableCell>25.5</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">41</TableCell>
                    <TableCell>8</TableCell>
                    <TableCell>10</TableCell>
                    <TableCell>26.5</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
