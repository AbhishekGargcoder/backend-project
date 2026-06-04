CREATE OR REPLACE FUNCTION notify_order_change()
RETURNS TRIGGER AS $$
DECLARE
    payload JSON;
BEGIN
    payload := json_build_object(
        'operation', TG_OP,
        'data',
        CASE
            WHEN TG_OP = 'DELETE'
            THEN row_to_json(OLD)
            ELSE row_to_json(NEW)
        END
    );

    PERFORM pg_notify(
        'orders_channel',
        payload::text
    );

    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER order_changes_trigger
AFTER INSERT OR UPDATE OR DELETE
ON "Order"
FOR EACH ROW
EXECUTE FUNCTION notify_order_change();