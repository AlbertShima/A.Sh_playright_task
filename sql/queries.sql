-- W3Schools SQL Try-It editor (https://www.w3schools.com/sql/trysql.asp?filename=trysql_select_all)
-- Tables: Customers, Orders, OrderDetails, Products, Shippers.
-- The shipper is matched by name, not by a hardcoded ShipperID.

-- 1. Customers that used United Package as shipper: each customer once,
--    with the number of such orders and their total value (quantity x product price),
--    sorted by value, highest first.
--    COUNT(DISTINCT ...) is needed because joining OrderDetails gives one row per order line.
SELECT
    c.CustomerName,
    c.Country,
    COUNT(DISTINCT o.OrderID)          AS UnitedPackageOrders,
    ROUND(SUM(od.Quantity * p.Price), 2) AS TotalValue
FROM Customers AS c
JOIN Orders       AS o  ON o.CustomerID = c.CustomerID
JOIN Shippers     AS s  ON s.ShipperID  = o.ShipperID
JOIN OrderDetails AS od ON od.OrderID   = o.OrderID
JOIN Products     AS p  ON p.ProductID  = od.ProductID
WHERE s.ShipperName = 'United Package'
GROUP BY c.CustomerID, c.CustomerName, c.Country
ORDER BY TotalValue DESC;


-- 2. Customers who placed at least one order but never used United Package.
--    NOT EXISTS excludes a customer if ANY of their orders went with United Package
--    (a simple WHERE ShipperID <> ... would wrongly keep customers who used it only sometimes).
SELECT
    c.CustomerName,
    c.Country
FROM Customers AS c
WHERE EXISTS (
        SELECT 1
        FROM Orders AS o
        WHERE o.CustomerID = c.CustomerID
      )
  AND NOT EXISTS (
        SELECT 1
        FROM Orders   AS o
        JOIN Shippers AS s ON s.ShipperID = o.ShipperID
        WHERE o.CustomerID = c.CustomerID
          AND s.ShipperName = 'United Package'
      )
ORDER BY c.CustomerName;
