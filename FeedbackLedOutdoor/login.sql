USE master;
GO

CREATE LOGIN feedback_app
WITH PASSWORD = 'Traktor@2026';
GO

USE FeedbackLedOutdoor;
GO

CREATE USER feedback_app
FOR LOGIN feedback_app;
GO

GRANT SELECT ON dbo.Vendedor TO feedback_app;
GRANT SELECT, INSERT ON dbo.Avaliacao TO feedback_app;
GO